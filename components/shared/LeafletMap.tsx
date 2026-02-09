"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Quest } from "@/lib/data";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

// Fix for default marker icons in Next.js
const iconUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
const iconRetinaUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png";
const shadowUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";

const customIcon = new L.Icon({
    iconUrl: iconUrl,
    iconRetinaUrl: iconRetinaUrl,
    shadowUrl: shadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

interface LeafletMapProps {
    quests: Quest[];
    center?: [number, number];
    zoom?: number;
}

function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
    const map = useMap();
    useEffect(() => {
        map.setView(center, zoom);
    }, [center, zoom, map]);
    return null;
}

export default function LeafletMap({ quests, center = [25.7617, -80.1918], zoom = 11 }: LeafletMapProps) {
    return (
        <MapContainer
            center={center}
            zoom={zoom}
            scrollWheelZoom={false}
            className="w-full h-full rounded-2xl z-0"
            style={{ minHeight: "300px", zIndex: 0 }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />

            <MapController center={center} zoom={zoom} />

            {quests.map((quest) => (
                <Marker
                    key={quest.id}
                    position={[quest.location.lat, quest.location.lng]}
                    icon={customIcon}
                >
                    <Popup className="leaflet-popup-dark">
                        <div className="p-1 min-w-[150px]">
                            <h3 className="font-bold text-sm mb-1">{quest.title}</h3>
                            <p className="text-xs text-gray-500 mb-2">{quest.location.name}</p>
                            <Link href={`/q/${quest.id}`} className="block">
                                <Button size="sm" className="w-full h-8 text-xs gap-1">
                                    View Event
                                    <ArrowRight className="w-3 h-3" />
                                </Button>
                            </Link>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}
