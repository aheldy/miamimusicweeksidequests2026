"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Card, CardContent } from "@/components/ui/Card";
import { MapPin, Send, CheckCircle2 } from "lucide-react";

export default function SuggestQuestPage() {
    const [isSubmitted, setIsSubmitted] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsSubmitted(true);
    }

    if (isSubmitted) {
        return (
            <div className="min-h-screen pb-24 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-20 h-20 bg-success/20 rounded-full flex items-center justify-center mb-6 animate-in zoom-in duration-300">
                    <CheckCircle2 className="w-10 h-10 text-success" />
                </div>
                <h1 className="text-2xl font-bold text-white mb-2">Suggestion Sent!</h1>
                <p className="text-gray-400 mb-8 max-w-xs">
                    Thanks for helping us uncover Miami's hidden gems. We'll review your suggestion shortly.
                </p>
                <Button onClick={() => setIsSubmitted(false)} variant="outline">
                    Submit Another
                </Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen pb-24">
            <Header title="Suggest a Quest" showBack />

            <main className="p-4 max-w-lg mx-auto space-y-6">
                <div className="space-y-2">
                    <h1 className="text-2xl font-bold text-white">Know a hidden spot?</h1>
                    <p className="text-gray-400 text-sm">
                        Tell us about a cool location in Miami that deserves a quest.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card className="bg-white/5 border-white/10">
                        <CardContent className="space-y-4 pt-6">
                            <Input label="Quest Title Idea" placeholder="e.g. The Old Lighthouse" required />
                            <Textarea
                                label="Why is it cool?"
                                placeholder="Describe the location and what makes it special..."
                                className="min-h-[120px]"
                                required
                            />
                            <Input label="Location Hint" placeholder="Address or cross streets" required />

                            <div className="pt-2">
                                <label className="text-sm font-medium text-white block mb-2">Photo (Optional)</label>
                                <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:bg-white/5 transition-colors cursor-pointer">
                                    <MapPin className="w-6 h-6 mx-auto mb-2 text-gray-500" />
                                    <span className="text-xs text-gray-400">Tap to add location photo</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Button type="submit" size="lg" className="w-full">
                        <Send className="w-4 h-4 mr-2" />
                        Submit Suggestion
                    </Button>
                </form>
            </main>
        </div>
    );
}
