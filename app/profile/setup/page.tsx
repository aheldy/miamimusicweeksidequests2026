"use client";

import { useActionState } from "react";
import { createProfile, ProfileState } from "@/app/actions/profile";
import { AvatarUpload } from "@/components/profile/AvatarUpload";
import { SocialInput } from "@/components/profile/SocialInput";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Instagram, Music2, Ghost, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";

const initialState: ProfileState = {};

export default function ProfileSetupPage() {
    const [state, formAction, isPending] = useActionState(createProfile, initialState);

    if (state.success) {
        return (
            <div className="min-h-screen flex items-center justify-center p-6 bg-quest-deep">
                <div className="bg-quest-dark/60 backdrop-blur-xl border border-quest-teal/20 rounded-2xl p-8 max-w-md w-full text-center space-y-6 animate-in zoom-in duration-300">
                    <div className="w-20 h-20 bg-quest-teal/20 rounded-full flex items-center justify-center mx-auto ring-4 ring-quest-teal/10">
                        <div className="text-4xl">🎉</div>
                    </div>

                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold text-white">Welcome Aboard!</h1>
                        <p className="text-quest-sand/80">
                            Your profile is all set up. Get ready to explore Miami's hidden side.
                        </p>
                    </div>

                    <div className="pt-4">
                        <Link href="/quests">
                            <Button className="w-full h-12 text-lg">
                                Start Your First Quest
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-quest-deep flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8 animate-in slide-in-from-bottom-4 duration-500">
                <div className="text-center space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight text-white">Create Your Profile</h2>
                    <p className="text-quest-sand/60">
                        Show the world who you are and where to find you.
                    </p>
                </div>

                <div className="bg-quest-dark/40 backdrop-blur-md border border-white/5 rounded-3xl p-8 shadow-2xl">
                    <form action={formAction} className="space-y-8">
                        {/* Avatar Section */}
                        <div className="flex flex-col items-center">
                            <AvatarUpload name="photoUrl" />
                            <p className="mt-4 text-sm text-quest-sand/50 text-center">
                                Tap to upload a profile photo
                            </p>
                        </div>

                        {/* Basic Info */}
                        <div className="space-y-4">
                            <Input
                                name="username"
                                label="Username"
                                placeholder="@username"
                                required
                                className="bg-quest-dark/60"
                                error={state.error && state.error.includes("Username") ? state.error : undefined}
                            />
                        </div>

                        {/* Social Links */}
                        <div className="space-y-4 pt-4 border-t border-white/5">
                            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                                Connect Socials
                            </h3>

                            <SocialInput
                                name="instagram"
                                label="Instagram"
                                placeholder="instagram_handle"
                                icon={Instagram}
                                className="pl-10"
                            />

                            <SocialInput
                                name="tiktok"
                                label="TikTok"
                                placeholder="tiktok_handle"
                                icon={Music2}
                                className="pl-10"
                            />

                            <SocialInput
                                name="snapchat"
                                label="Snapchat"
                                placeholder="snapchat_handle"
                                icon={Ghost}
                                className="pl-10"
                            />
                        </div>

                        {state.error && !state.error.includes("Username") && (
                            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
                                {state.error}
                            </div>
                        )}

                        <Button
                            type="submit"
                            className="w-full h-12 text-base font-semibold shadow-lg shadow-quest-teal/20 hover:shadow-quest-teal/40 transition-shadow"
                            disabled={isPending}
                        >
                            {isPending ? (
                                <>
                                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                    Creating Profile...
                                </>
                            ) : (
                                "Complete Profile"
                            )}
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
