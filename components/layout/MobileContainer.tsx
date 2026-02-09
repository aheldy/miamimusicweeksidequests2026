import { cn } from "@/lib/utils";

interface MobileContainerProps {
    children: React.ReactNode;
    className?: string;
}

/**
 * Mobile-first container that constrains content width on larger screens
 * while maintaining full width on mobile devices
 */
export function MobileContainer({ children, className }: MobileContainerProps) {
    return (
        <div
            className={cn(
                "w-full max-w-md mx-auto min-h-screen flex flex-col",
                className
            )}
        >
            {children}
        </div>
    );
}
