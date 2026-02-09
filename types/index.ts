/**
 * Core type definitions for SideQuests.io
 */

export interface Quest {
    id: string;
    title: string;
    description: string;
    location: {
        lat: number;
        lng: number;
        address?: string;
    };
    difficulty: "easy" | "medium" | "hard";
    estimatedTime: number; // in minutes
    reward: number; // points
    status: "active" | "completed" | "locked";
    imageUrl?: string;
    qrCode: string;
}

export interface Breadcrumb {
    id: string;
    questId: string;
    userId: string;
    content: string;
    mediaUrl?: string;
    createdAt: Date;
    isAnonymous: boolean;
}

export interface User {
    id: string;
    username?: string;
    totalPoints: number;
    completedQuests: string[];
    isAnonymous: boolean;
}
