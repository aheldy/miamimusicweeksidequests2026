'use client';

import { useState } from 'react';
import { Breadcrumb } from "@/lib/data";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { MessageSquare, Clock, Share2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SocialShare } from "@/components/shared/SocialShare";

interface BreadcrumbCardProps {
    breadcrumb: Breadcrumb;
}

export function BreadcrumbCard({ breadcrumb }: BreadcrumbCardProps) {
    const [showShare, setShowShare] = useState(false);

    return (
        <>
            <Card className="bg-white/5 border-white/5 overflow-hidden">
                <CardContent className="pt-6">
                    <p className="text-gray-200 text-sm leading-relaxed">
                        "{breadcrumb.content}"
                    </p>
                </CardContent>
                <CardFooter className="flex justify-between items-center bg-white/5 p-3 px-6 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                        <span className="font-medium text-privacy-purple">@{breadcrumb.author}</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{breadcrumb.timestamp}</span>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 text-gray-500 hover:text-white"
                            onClick={() => setShowShare(true)}
                        >
                            <Share2 className="w-3 h-3" />
                        </Button>
                    </div>
                </CardFooter>
            </Card>

            <SocialShare
                isOpen={showShare}
                onClose={() => setShowShare(false)}
                data={{
                    title: breadcrumb.content,
                    type: 'breadcrumb'
                }}
            />
        </>
    );
}
