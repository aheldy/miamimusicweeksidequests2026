"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { MapPin, Plus, List, Settings, LogOut } from "lucide-react";
import { Header } from "@/components/layout/Header";

export default function AdminDashboard() {
    return (
        <div className="min-h-screen pb-24">
            <Header title="Admin Dashboard" showBack />

            <main className="p-4 space-y-6">
                <div className="flex flex-col items-center justify-center p-6 bg-privacy-purple/10 rounded-2xl mb-6">
                    <div className="w-16 h-16 rounded-full bg-privacy-purple flex items-center justify-center mb-4">
                        <Settings className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-xl font-bold text-white mb-1">Admin Control</h2>
                    <p className="text-sm text-muted">Manage Miami Quests</p>
                </div>

                <div className="grid gap-4">
                    <Link href="/admin/quests/new">
                        <Card className="hover:bg-white/10 transition-colors">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-lg">Add New Quest</CardTitle>
                                <Plus className="w-5 h-5 text-quest-gold" />
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted">Create a new quest location with geolocation data.</p>
                            </CardContent>
                        </Card>
                    </Link>

                    <Link href="/quests">
                        <Card className="hover:bg-white/10 transition-colors">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-lg">Manage Quests</CardTitle>
                                <List className="w-5 h-5 text-quest-gold" />
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted">View and edit existing quests.</p>
                            </CardContent>
                        </Card>
                    </Link>
                </div>

                <div className="pt-8">
                    <Button variant="outline" className="w-full text-error border-error/50 hover:bg-error/10">
                        <LogOut className="w-4 h-4 mr-2" />
                        Sign Out
                    </Button>
                </div>
            </main>
        </div>
    );
}
