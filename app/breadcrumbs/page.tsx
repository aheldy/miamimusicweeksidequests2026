import { BREADCRUMBS } from "@/lib/data";
import { BreadcrumbCard } from "@/components/shared/BreadcrumbCard";

export default function BreadcrumbsPage() {
    return (
        <main className="min-h-screen p-4 pb-24 space-y-6">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold text-white">Community Breadcrumbs</h1>
                <p className="text-gray-400 text-sm">
                    Notes left by fellow explorers. Leave a mark, but keep it clean.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {BREADCRUMBS.map((crumb) => (
                    <BreadcrumbCard key={crumb.id} breadcrumb={crumb} />
                ))}
            </div>
        </main>
    );
}
