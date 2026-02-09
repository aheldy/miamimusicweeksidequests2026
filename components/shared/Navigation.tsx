"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Search, User, Home } from "lucide-react";
import { cn } from "@/components/ui/Button";

export function Navigation() {
    const pathname = usePathname();

    const links = [
        { href: "/", label: "Home", icon: Home },
        { href: "/quests", label: "Quests", icon: MapPin },
        { href: "/breadcrumbs", label: "Breadcrumbs", icon: Search }, // Temporary icon
        // { href: "/profile", label: "Profile", icon: User }, // Future
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 border-t border-white/10 bg-[#0f172a]/80 backdrop-blur-xl z-50 pb-safe">
            <div className="flex justify-around items-center h-16">
                {links.map(({ href, label, icon: Icon }) => {
                    const isActive = pathname === href;
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={cn(
                                "flex flex-col items-center justify-center w-full h-full transition-colors active:scale-95 duration-100",
                                isActive ? "text-quest-gold" : "text-gray-400 hover:text-gray-200"
                            )}
                        >
                            <Icon className={cn("w-6 h-6 mb-1", isActive && "fill-current/20")} />
                            <span className="text-[10px] font-medium">{label}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
