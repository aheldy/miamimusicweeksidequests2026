import Link from "next/link";
import { QUESTS } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/Card";
import { MapPin, Trophy, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function QuestsPage() {
    const questsList = Object.values(QUESTS);

    return (
        <main className="min-h-screen p-4 pb-24 space-y-6">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold text-white">MMW 2026 Schedule</h1>
                <p className="text-gray-400 text-sm">
                    Find the best events and vibes. Check-in to verify and earn badges.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {questsList.map((quest) => (
                    <Card key={quest.id} className="border-white/10 bg-white/5 active:scale-[0.98] transition-transform">
                        <CardHeader className="pb-3">
                            <div className="flex justify-between items-start">
                                <CardTitle className="text-lg">{quest.title}</CardTitle>
                                <div className="bg-quest-gold/20 text-quest-gold text-xs font-bold px-2 py-1 rounded uppercase">
                                    {quest.difficulty}
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="pb-3">
                            <p className="text-gray-400 text-sm mb-3 line-clamp-2">{quest.description}</p>
                            <div className="flex items-center text-xs text-gray-500 gap-3">
                                <span className="flex items-center gap-1">
                                    <Trophy className="w-3 h-3" />
                                    {quest.xp} VIBES
                                </span>
                                <span className="flex items-center gap-1">
                                    <MapPin className="w-3 h-3" />
                                    {quest.location.name}
                                </span>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Link href={`/q/${quest.id}`} className="w-full">
                                <Button variant="outline" className="w-full justify-between group">
                                    View Event Details
                                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </main>
    );
}
