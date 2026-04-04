"use server";

import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import { currentUser } from "@clerk/nextjs/server";

export async function syncUser() {
  try {
    await connectToDatabase();
    
    // currentUser is a Next.js server helper from clerk
    const clerkUser = await currentUser();
    if (!clerkUser) return null;

    const email = clerkUser.emailAddresses[0]?.emailAddress;

    const user = await User.findOneAndUpdate(
      { clerkId: clerkUser.id },
      {
        clerkId: clerkUser.id,
        email: email,
        firstName: clerkUser.firstName,
        lastName: clerkUser.lastName,
        imageUrl: clerkUser.imageUrl,
      },
      { upsert: true, new: true }
    );

    return JSON.parse(JSON.stringify(user));
  } catch (error: any) {
    console.error("Error syncing user:", error);
    throw new Error(error.message);
  }
}
