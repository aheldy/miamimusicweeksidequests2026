"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { MapPin, Save, Loader2 } from "lucide-react";

export function QuestForm() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsLoading(false);
        router.push("/admin");
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <Card className="bg-white/5 border-white/10">
                <CardHeader>
                    <CardTitle className="text-lg">Quest Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Input label="Quest Title" placeholder="e.g. The Secret Garden" required />
                    <Textarea label="Description" placeholder="Brief mission briefing..." required />

                    <div className="grid grid-cols-2 gap-4">
                        <Input label="XP Reward" type="number" placeholder="100" required />
                        <Input label="Est. Time (min)" type="number" placeholder="30" required />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-white">Difficulty</label>
                        <div className="flex gap-2">
                            {["Easy", "Medium", "Hard"].map((level) => (
                                <button
                                    key={level}
                                    type="button"
                                    className="px-4 py-2 rounded-lg border border-white/20 hover:bg-white/10 text-sm focus:ring-2 focus:ring-privacy-purple ring-offset-background"
                                >
                                    {level}
                                </button>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
                <CardHeader>
                    <CardTitle className="text-lg">Location</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="h-48 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-muted">
                        <div className="text-center space-y-2">
                            <MapPin className="w-8 h-8 mx-auto opacity-50" />
                            <p className="text-xs">Map selection coming soon</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="Latitude" placeholder="25.7617" required />
                        <Input label="Longitude" placeholder="-80.1918" required />
                    </div>
                    <Input label="Location Name" placeholder="e.g. Wynwood Walls" required />
                </CardContent>
            </Card>

            <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                {isLoading ? (
                    <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creating Quest...
                    </>
                ) : (
                    <>
                        <Save className="w-4 h-4 mr-2" />
                        Create Quest
                    </>
                )}
            </Button>
        </form>
    );
}
