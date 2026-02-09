"use client";

import dynamic from "next/dynamic";
import { Quest } from "@/lib/data";
import { Loader2 } from "lucide-react";

const LeafletMap = dynamic(() => import("./LeafletMap"), {
    loading: () => (
        <div className="w-full h-[300px] bg-white/5 rounded-2xl flex items-center justify-center animate-pulse">
            <div className="text-center">
                <Loader2 className="w-8 h-8 text-quest-gold animate-spin mx-auto mb-2" />
                <p className="text-xs text-gray-400">Loading map...</p>
            </div>
        </div>
    ),
    ssr: false
});

interface MapProps {
    quests: Quest[];
    center?: [number, number];
    zoom?: number;
    className?: string;
}

export function MapWrapper(props: MapProps) {
    return (
        <div className={props.className}>
            <LeafletMap {...props} />
        </div>
    );
}
