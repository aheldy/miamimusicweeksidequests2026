'use server'

import { db } from "@/lib/db";
import { Prisma } from "@/lib/generated/prisma";

export type ProfileState = {
    success?: boolean;
    error?: string;
    userId?: string;
};

export async function createProfile(prevState: ProfileState, formData: FormData): Promise<ProfileState> {
    const username = formData.get("username") as string;
    const photoUrl = formData.get("photoUrl") as string; // Expecting base64 string or URL
    const instagram = formData.get("instagram") as string;
    const tiktok = formData.get("tiktok") as string;
    const snapchat = formData.get("snapchat") as string;

    if (!username) {
        return { error: "Username is required" };
    }

    try {
        // Determine a mock authProviderId for this demo flow
        // In a real app, this would come from the session
        const mockAuthId = `mock-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

        const newUser = await db.user.create({
            data: {
                authProviderId: mockAuthId,
                username,
                photoUrl: photoUrl || null,
                instagramHandle: instagram || null,
                tiktokHandle: tiktok || null,
                snapchatHandle: snapchat || null,
            },
        });

        return { success: true, userId: newUser.id };
    } catch (error: any) {
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                return { error: "Username already taken" };
            }
        }
        console.error("Profile creation error:", error);
        return { error: "Failed to create profile. Please try again." };
    }
}
