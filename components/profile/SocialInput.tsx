"use client";

import { createElement } from "react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface SocialInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    icon?: LucideIcon;
    label: string;
    description?: string;
    variant?: "default" | "error";
    error?: string;
}

export function SocialInput({
    className,
    icon,
    label,
    description,
    error,
    variant = "default",
    ...props
}: SocialInputProps) {
    return (
        <div className="w-full space-y-2 group">
            <div className="flex justify-between items-baseline">
                {label && (
                    <label className="text-sm font-medium leading-none text-quest-sand peer-disabled:cursor-not-allowed peer-disabled:opacity-70 group-focus-within:text-quest-teal transition-colors">
                        {label}
                    </label>
                )}
                {description && (
                    <span className="text-[10px] uppercase font-bold tracking-wider text-quest-sand/40">
                        {description}
                    </span>
                )}
            </div>

            <div className="relative flex items-center">
                {icon && (
                    <div className="absolute left-3 text-quest-sand/50 group-focus-within:text-quest-teal transition-colors">
                        {createElement(icon, { className: "w-5 h-5" })}
                    </div>
                )}

                <input
                    className={cn(
                        "flex h-12 w-full rounded-xl border border-quest-sand/10 bg-quest-dark/40 px-3 py-2 text-sm text-quest-sand file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-quest-sand/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quest-teal focus-visible:border-transparent disabled:cursor-not-allowed disabled:opacity-50 transition-all shadow-inner hover:bg-quest-dark/60",
                        icon && "pl-10",
                        error && "border-quest-coral focus-visible:ring-quest-coral",
                        className
                    )}
                    {...props}
                />
            </div>

            {error && <p className="text-xs text-quest-coral animate-pulse">{error}</p>}
        </div>
    );
}
