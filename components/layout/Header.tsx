"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeaderProps {
    title?: string;
    showBack?: boolean;
    action?: React.ReactNode;
    className?: string;
}

/**
 * Contextual header with optional back button and actions
 */
export function Header({ title, showBack = false, action, className }: HeaderProps) {
    const router = useRouter();

    return (
        <header
            className={cn(
                "sticky top-0 z-40 w-full border-b border-white/10 bg-background/80 backdrop-blur-xl",
                className
            )}
        >
            <div className="flex items-center justify-between h-14 px-4">
                <div className="flex items-center gap-3">
                    {showBack && (
                        <button
                            onClick={() => router.back()}
                            className="flex items-center justify-center w-10 h-10 -ml-2 rounded-full hover:bg-white/10 active:scale-95 transition-all"
                            aria-label="Go back"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </button>
                    )}
                    {title && (
                        <h1 className="text-lg font-semibold truncate">{title}</h1>
                    )}
                </div>
                {action && <div className="flex items-center">{action}</div>}
            </div>
        </header>
    );
}
