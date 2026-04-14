import { anthropic } from '@ai-sdk/anthropic';
import { streamText, Message as AIMessage } from 'ai';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { pipeline, env } from '@xenova/transformers';

env.allowLocalModels = false;

class PipelineSingleton {
  static task = 'feature-extraction';
  static model = 'Xenova/all-MiniLM-L6-v2';
  static instance: any = null;

  static async getInstance() {
    if (this.instance === null) {
      this.instance = pipeline(this.task, this.model);
    }
    return this.instance;
  }
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ agentId: string }> }
) {
  try {
    const { agentId } = await params;
    const body = await req.json();
    const { messages, conversationId, userId } = body as { messages: AIMessage[], conversationId?: string, userId?: string };

    if (!messages || messages.length === 0) {
      return NextResponse.json({ error: 'Messages are required' }, { status: 400 });
    }

    const agent = await prisma.agent.findUnique({
      where: { id: agentId },
    });

    if (!agent) {
      return NextResponse.json({ error: 'Agent not found' }, { status: 404 });
    }

    // Get the latest user message
    const lastUserMessage = messages[messages.length - 1];

    if (lastUserMessage.role !== 'user') {
      return NextResponse.json({ error: 'Last message must be from user' }, { status: 400 });
    }

    // 1. Embed the user's query
    const extractor = await PipelineSingleton.getInstance();
    const output = await extractor(lastUserMessage.content, { pooling: 'mean', normalize: true });
    const queryEmbedding = Array.from<number>(output.data);

    // 2. Retrieve relevant chunks using pgvector <-> operator with Prisma raw query
    // We only want chunks that belong to this agent's files.
    // First, let's get the file IDs for this agent.
    const agentFiles = await prisma.file.findMany({ where: { agentId } });
    const fileIds = agentFiles.map(f => f.id);

    let contextText = '';
    
    if (fileIds.length > 0) {
      // Find top 5 chunks
      // We use IN clause for fileIds manually, but Prisma raw queries format arrays well.
      // E.g., ${Prisma.join(fileIds)}
      // For simplicity, we can do a JOIN in the raw query
      const chunks = await prisma.$queryRaw<Array<{ content: string }>>`
        SELECT c.content
        FROM "Chunk" c
        JOIN "File" f ON c."fileId" = f.id
        WHERE f."agentId" = ${agentId}
        ORDER BY c.embedding <-> ${queryEmbedding}::vector
        LIMIT 5;
      `;

      if (chunks.length > 0) {
        contextText = chunks.map(c => c.content).join('\n\n');
      }
    }

    const systemPrompt = `
You are ${agent.name}. 
${agent.systemPrompt}

Here is the relevant factual context for the user's query:
<context>
${contextText}
</context>

Using the above <context>, answer the user's query. If the answer is not in the context, you may say you don't know based on the provided documents. Ensure your tone matches your character settings.
    `.trim();

    // Generate Vercel AI SDK stream
    const result = streamText({
      model: anthropic(agent.modelPreference), // e.g. claude-3-5-sonnet-20240620
      system: systemPrompt,
      messages: messages,
      // Optional: onFinish callback to save the messages to the DB
      async onFinish({ text }) {
        if (conversationId && userId) {
          // Save user message
          await prisma.message.create({
             data: {
               role: 'user',
               content: lastUserMessage.content,
               conversationId
             }
          });
          // Save assistant message
          await prisma.message.create({
             data: {
               role: 'assistant',
               content: text,
               conversationId
             }
          });
        }
      }
    });

    return result.toDataStreamResponse();
  } catch (error: any) {
    console.error('Chat endpoint error:', error);
    return NextResponse.json(
      { error: 'An error occurred during chat processing' },
      { status: 500 }
    );
  }
}
