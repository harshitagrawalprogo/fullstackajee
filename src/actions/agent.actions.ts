"use server";

import connectToDatabase from "@/lib/mongodb";
import Agent, { IAgent } from "@/models/Agent";
import User from "@/models/User";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function createAgent(data: Partial<IAgent>) {
  try {
    await connectToDatabase();

    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    // Find the mongo user
    const user = await User.findOne({ clerkId: userId });
    if (!user) {
      throw new Error("User not found in database. Please sync your user profile first.");
    }

    const newAgent = await Agent.create({
      ...data,
      creatorId: user._id,
    });

    revalidatePath("/agents"); // Adjust based on the desired default revalidation path
    return JSON.parse(JSON.stringify(newAgent));
  } catch (error: any) {
    console.error("Failed to create agent:", error);
    throw new Error(error.message);
  }
}

export async function getAgents() {
  try {
    await connectToDatabase();
    // Return all public agents, optionally populate creator info
    const agents = await Agent.find({ isPublic: true }).populate("creatorId", "firstName lastName");
    return JSON.parse(JSON.stringify(agents));
  } catch (error: any) {
    console.error("Failed to get agents:", error);
    throw new Error(error.message);
  }
}

export async function getAgentById(id: string) {
  try {
    await connectToDatabase();
    const agent = await Agent.findById(id);
    if (!agent) {
      throw new Error("Agent not found");
    }
    return JSON.parse(JSON.stringify(agent));
  } catch (error: any) {
    console.error("Failed to get agent:", error);
    throw new Error(error.message);
  }
}
