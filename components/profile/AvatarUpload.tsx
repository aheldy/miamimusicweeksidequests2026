"use client";

import { useState, useRef } from "react";
import { Camera, Image as ImageIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface AvatarUploadProps {
    name?: string;
    defaultValue?: string;
    onImageChange?: (base64: string | null) => void;
}

export function AvatarUpload({ name = "photoUrl", defaultValue, onImageChange }: AvatarUploadProps) {
    const [preview, setPreview] = useState<string | null>(defaultValue || null);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Resize logic using Canvas
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement("canvas");
                const ctx = canvas.getContext("2d");
                const MAX_WIDTH = 300;
                const MAX_HEIGHT = 300;
                let width = img.width;
                let height = img.height;

                if (width > height) {
                    if (width > MAX_WIDTH) {
                        height *= MAX_WIDTH / width;
                        width = MAX_WIDTH;
                    }
                } else {
                    if (height > MAX_HEIGHT) {
                        width *= MAX_HEIGHT / height;
                        height = MAX_HEIGHT;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                ctx?.drawImage(img, 0, 0, width, height);
                const dataUrl = canvas.toDataURL("image/jpeg", 0.7);
                setPreview(dataUrl);
                if (onImageChange) onImageChange(dataUrl);
            };
            img.src = event.target?.result as string;
        };
        reader.readAsDataURL(file);
    };

    const handleRemove = () => {
        setPreview(null);
        if (inputRef.current) inputRef.current.value = "";
        if (onImageChange) onImageChange(null);
    };

    return (
        <div className="flex flex-col items-center gap-4">
            <div
                className={cn(
                    "relative w-32 h-32 rounded-full overflow-hidden border-4 border-quest-dark bg-quest-dark/50 cursor-pointer shadow-lg transition-all hover:scale-105 active:scale-95 group",
                    !preview && "flex items-center justify-center border-dashed border-quest-sand/20"
                )}
                onClick={() => inputRef.current?.click()}
            >
                {preview ? (
                    <>
                        <img
                            src={preview}
                            alt="Avatar preview"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Camera className="w-8 h-8 text-white" />
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col items-center text-quest-sand/50 group-hover:text-quest-sand transition-colors">
                        <Camera className="w-10 h-10 mb-1" />
                        <span className="text-[10px] uppercase font-bold tracking-wider">Upload</span>
                    </div>
                )}
            </div>

            {preview && (
                <button
                    type="button"
                    onClick={handleRemove}
                    className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
                >
                    <X className="w-3 h-3" /> Remove Photo
                </button>
            )}

            <input
                type="hidden"
                name={name}
                value={preview || ""}
            />
            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
            />
        </div>
    );
}
