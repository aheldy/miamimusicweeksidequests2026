import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

interface CTASectionProps {
    title: string;
    description: string;
    primaryAction: {
        label: string;
        href: string;
    };
}

export function CTASection({ title, description, primaryAction }: CTASectionProps) {
    return (
        <section className="w-full py-12 px-4 text-center">
            <div className="max-w-md mx-auto space-y-4">
                <h2 className="text-2xl font-bold text-white">{title}</h2>
                <p className="text-gray-400">{description}</p>
                <div className="pt-4">
                    <Link href={primaryAction.href}>
                        <Button size="lg" className="w-full gap-2">
                            {primaryAction.label}
                            <ArrowRight className="w-4 h-4" />
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
