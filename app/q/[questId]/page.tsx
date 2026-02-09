import Link from "next/link";
import { notFound } from "next/navigation";
import { getQuestById } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/Card";
import { MapPin, Trophy, AlertCircle, ArrowLeft } from "lucide-react";
import { QuestCompletionWrapper } from "@/components/shared/QuestCompletionWrapper";

interface PageProps {
    params: Promise<{ questId: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function QuestPage({ params, searchParams }: PageProps) {
    const { questId } = await params;
    const quest = getQuestById(questId);

    if (!quest) {
        return notFound();
    }

    return (
        <main className="min-h-screen p-4 pb-24 space-y-6">
            <Link href="/quests" className="inline-flex items-center text-gray-400 hover:text-white mb-4">
                <ArrowLeft className="w-4 h-4 mr-1" />
                Back to Map
            </Link>

            <div className="space-y-2">
                <div className="flex items-center gap-2 text-quest-gold text-sm font-semibold uppercase tracking-wider">
                    <Trophy className="w-4 h-4" />
                    <span>{quest.xp} VIBES</span>
                    <span className="text-gray-600">•</span>
                    <span>{quest.difficulty}</span>
                </div>
                <h1 className="text-3xl font-bold text-white leading-tight">{quest.title}</h1>
                <p className="flex items-center text-gray-400 text-sm">
                    <MapPin className="w-4 h-4 mr-1" />
                    {quest.location.name}
                </p>
            </div>

            <Card className="border-privacy-purple/30 bg-privacy-purple/5">
                <CardHeader>
                    <CardTitle className="text-lg">Event Intel</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="leading-relaxed">{quest.description}</p>
                </CardContent>
            </Card>

            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Vibe Checklist</h3>
                <ul className="space-y-3">
                    {quest.steps.map((step, index) => (
                        <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/5">
                            <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-xs font-bold text-white">
                                {index + 1}
                            </span>
                            <span className="text-gray-300 text-sm">{step}</span>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="fixed bottom-20 left-0 right-0 p-4 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/95 to-transparent z-10">
                <Button size="lg" className="w-full bg-privacy-purple text-white shadow-lg shadow-privacy-purple/25">
                    Check In
                </Button>
            </div>

            <QuestCompletionWrapper
                questTitle={quest.title}
                xp={quest.xp}
                difficulty={quest.difficulty}
            />
        </main>
    );
}
