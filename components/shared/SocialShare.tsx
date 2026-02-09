'use client';

import { useState } from 'react';
import { generateStoryImage, shareToNativeOS } from '@/lib/social';
import { Button } from '@/components/ui/Button';
import { Share, Download, X, Copy, Check, Instagram } from 'lucide-react';
import { Card } from '@/components/ui/Card';

interface SocialShareProps {
    isOpen: boolean;
    onClose: () => void;
    data: {
        title: string;
        xp?: number;
        difficulty?: string;
        type: 'quest' | 'breadcrumb';
    };
}

export function SocialShare({ isOpen, onClose, data }: SocialShareProps) {
    const [status, setStatus] = useState<'idle' | 'generating' | 'ready' | 'error'>('idle');
    const [imageBlob, setImageBlob] = useState<Blob | null>(null);
    const [copied, setCopied] = useState(false);

    if (!isOpen) return null;

    const handleGenerate = async () => {
        setStatus('generating');
        try {
            const blob = await generateStoryImage({
                title: data.title,
                subtitle: data.type === 'quest' ? `+${data.xp} VIBES` : 'Spotted at MMW',
                difficulty: data.difficulty,
                footer: 'miamisidequests.io'
            });

            if (blob) {
                setImageBlob(blob);
                setStatus('ready');
            } else {
                setStatus('error');
            }
        } catch (e) {
            console.error(e);
            setStatus('error');
        }
    };

    // Auto-generate on mount (or first open) could be better, but explicit is okay too.
    // Let's trigger it immediately if it's open and idle.
    if (isOpen && status === 'idle') {
        handleGenerate();
    }

    const handleShare = async () => {
        if (!imageBlob) return;

        const file = new File([imageBlob], 'sidequests-story.png', { type: 'image/png' });
        const shared = await shareToNativeOS(file, 'SideQuests', 'Check out this quest!');

        if (!shared) {
            // Fallback: Just download it?
            handleDownload();
        }
    };

    const handleDownload = () => {
        if (!imageBlob) return;
        const url = URL.createObjectURL(imageBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'sidequest-story.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleCopyLink = () => {
        // Deep link or just web link
        const url = window.location.href.split('?')[0]; // Clean URL
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="w-full max-w-sm p-4 animate-in slide-in-from-bottom-10 duration-300">
                <Card className="bg-[#1e1e1e] border-gray-800 shadow-2xl overflow-hidden relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-white"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <div className="p-6 space-y-6">
                        <div className="text-center">
                            <h2 className="text-2xl font-bold text-white mb-2">Vibe Verified!</h2>
                            <p className="text-gray-400 text-sm">
                                Capture the moment. MMW 2026.
                            </p>
                        </div>

                        {/* Preview Area */}
                        <div className="aspect-[9/16] w-full bg-gray-900 rounded-lg flex items-center justify-center overflow-hidden border border-gray-800">
                            {status === 'generating' && (
                                <span className="animate-pulse text-gray-500 text-sm">Generating souvenir...</span>
                            )}
                            {status === 'ready' && imageBlob && (
                                <img
                                    src={URL.createObjectURL(imageBlob)}
                                    alt="Story Preview"
                                    className="w-full h-full object-cover"
                                />
                            )}
                            {status === 'error' && (
                                <span className="text-red-400 text-sm">Could not generate image.</span>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="space-y-3">
                            <Button
                                onClick={handleShare}
                                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white border-0"
                                disabled={status !== 'ready'}
                            >
                                <Instagram className="w-4 h-4 mr-2" />
                                Share to Stories
                            </Button>

                            <div className="grid grid-cols-2 gap-3">
                                <Button
                                    variant="outline"
                                    onClick={handleDownload}
                                    disabled={status !== 'ready'}
                                    className="border-gray-700 hover:bg-gray-800 text-gray-300"
                                >
                                    <Download className="w-4 h-4 mr-2" />
                                    Save
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={handleCopyLink}
                                    className="border-gray-700 hover:bg-gray-800 text-gray-300"
                                >
                                    {copied ? <Check className="w-4 h-4 mr-2 text-green-500" /> : <Copy className="w-4 h-4 mr-2" />}
                                    {copied ? 'Copied' : 'Copy Link'}
                                </Button>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
