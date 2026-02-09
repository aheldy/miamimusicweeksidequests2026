'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { SocialShare } from '@/components/shared/SocialShare';
import { Button } from '@/components/ui/Button';
import { Trophy } from 'lucide-react';

interface QuestCompletionWrapperProps {
    questTitle: string;
    xp: number;
    difficulty: string;
}

export function QuestCompletionWrapper({ questTitle, xp, difficulty }: QuestCompletionWrapperProps) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [showShare, setShowShare] = useState(false);

    useEffect(() => {
        if (searchParams.get('completed') === 'true') {
            setShowShare(true);
        }
    }, [searchParams]);

    const handleClose = () => {
        setShowShare(false);
        // Clean up URL
        const params = new URLSearchParams(searchParams.toString());
        params.delete('completed');
        router.replace(`?${params.toString()}`, { scroll: false });
    };

    const handleMockComplete = () => {
        // In a real app, this would be triggering the verify API
        // For now, just show the share sheet
        setShowShare(true);
    };

    return (
        <>
            <div className="fixed bottom-36 left-0 right-0 px-4 flex justify-center z-10 pointer-events-none">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={handleMockComplete}
                    className="pointer-events-auto bg-black/50 backdrop-blur text-xs border-white/10 text-gray-400 hover:text-white"
                >
                    <Trophy className="w-3 h-3 mr-1" />
                    Dev: Trigger Vibe Check
                </Button>
            </div>

            <SocialShare
                isOpen={showShare}
                onClose={handleClose}
                data={{
                    title: questTitle,
                    xp: xp,
                    difficulty: difficulty,
                    type: 'quest'
                }}
            />
        </>
    );
}
