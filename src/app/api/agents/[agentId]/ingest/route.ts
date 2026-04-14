import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { pipeline, env } from '@xenova/transformers';
import pdfParse from 'pdf-parse';

// Disable local models for xenova to use the remote Hugging Face hub if preferred,
// but for Edge/Serverless environments in Next.js, we often need specific webpack logic.
// By default, it will download to cache on the first run.
env.allowLocalModels = false;

class PipelineSingleton {
  static task = 'feature-extraction';
  static model = 'Xenova/all-MiniLM-L6-v2';
  static instance: any = null;

  static async getInstance(progress_callback?: Function) {
    if (this.instance === null) {
      this.instance = pipeline(this.task, this.model, { progress_callback });
    }
    return this.instance;
  }
}

// Basic text chunker
function chunkText(text: string, chunkSize: number = 500, overlap: number = 100): string[] {
  // basic chunking by characters or sentences could be better,
  // here we do a simple word-based or char-based strategy
  const words = text.split(/\s+/);
  const chunks: string[] = [];
  let i = 0;
  
  while (i < words.length) {
    const chunkWords = words.slice(i, i + chunkSize);
    chunks.push(chunkWords.join(" "));
    i += (chunkSize - overlap);
  }
  return chunks;
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ agentId: string }> }
) {
  try {
    const { agentId } = await params;
    const body = await req.json();
    const { fileUrl, fileName, mimeType } = body;

    if (!fileUrl || !fileName) {
      return NextResponse.json({ error: 'fileUrl and fileName are required' }, { status: 400 });
    }

    // Ensure agent exists
    const agent = await prisma.agent.findUnique({ where: { id: agentId } });
    if (!agent) {
       return NextResponse.json({ error: 'Agent not found' }, { status: 404 });
    }

    // Fetch the file content
    const fileResponse = await fetch(fileUrl);
    if (!fileResponse.ok) {
        return NextResponse.json({ error: 'Failed to download file from Uploadcare' }, { status: 500 });
    }

    let textContent = '';

    if (mimeType === 'application/pdf' || fileUrl.toLowerCase().endsWith('.pdf') || fileName.toLowerCase().endsWith('.pdf')) {
      const arrayBuffer = await fileResponse.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const pdfData = await pdfParse(buffer);
      textContent = pdfData.text;
    } else {
      textContent = await fileResponse.text();
    }

    if (!textContent || textContent.trim().length === 0) {
       return NextResponse.json({ error: 'No text extracted from file' }, { status: 400 });
    }

    // Save File record in DB
    const dbFile = await prisma.file.create({
      data: {
        agentId,
        url: fileUrl,
        name: fileName,
      }
    });

    // Chunk text
    const chunks = chunkText(textContent, 200, 40); // 200 words per chunk

    // Generate embeddings
    const extractor = await PipelineSingleton.getInstance();

    // Insert chunks and embeddings
    for (const chunk of chunks) {
      if (!chunk.trim()) continue;
      
      const output = await extractor(chunk, { pooling: 'mean', normalize: true });
      const embedding = Array.from(output.data); // e.g. 384-dimensional array
      
      // format for pgvector: '[v1, v2, ...]'
      // Prisma has no built-in vector yet so we insert via raw query using the dbFile.id
      await prisma.$executeRaw`
        INSERT INTO "Chunk" ("id", "content", "fileId", "createdAt", "embedding")
        VALUES (
          gen_random_uuid(),
          ${chunk},
          ${dbFile.id},
          NOW(),
          ${embedding}::vector
        )
      `;
    }

    return NextResponse.json({ success: true, fileId: dbFile.id, chunkCount: chunks.length }, { status: 200 });

  } catch (err: any) {
    console.error('Ingest error:', err);
    return NextResponse.json({ error: 'Failed to process file', details: err?.message }, { status: 500 });
  }
}
