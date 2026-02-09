export type ShareType = 'quest' | 'breadcrumb';

interface ShareData {
    title: string;
    subtitle?: string; // e.g., "50 XP" or "Found a Breadcrumb"
    footer?: string;   // e.g., "miamisidequests.io"
    difficulty?: string; // For gradient selection
    accentColor?: string;
}

/**
 * Generates a shareable image (Blob) for Instagram Stories using HTML5 Canvas.
 */
export async function generateStoryImage(data: ShareData): Promise<Blob | null> {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Dimensions: 1080x1920 (9:16)
    const width = 1080;
    const height = 1920;
    canvas.width = width;
    canvas.height = height;

    // 1. Background Gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, height);

    // Choose colors based on difficulty or default
    const colors = getGradientColors(data.difficulty);
    gradient.addColorStop(0, colors.top);
    gradient.addColorStop(1, colors.bottom);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 2. Overlay Texture/Pattern (Optional - plain for now)

    // 3. Central Content
    ctx.textAlign = 'center';

    // "VIBE VERIFIED" or similar Header
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = 'bold 60px Inter, system-ui, sans-serif';
    ctx.fillText(data.subtitle?.toUpperCase() || 'VIBE VERIFIED', width / 2, height / 2 - 200);

    // Main Title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 120px Inter, system-ui, sans-serif';
    wrapText(ctx, data.title, width / 2, height / 2, 900, 140);

    // Footer / URL
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.font = '50px Inter, system-ui, sans-serif';
    ctx.fillText('miamisidequests.io', width / 2, height - 150);

    // Convert to Blob
    return new Promise((resolve) => {
        canvas.toBlob((blob) => {
            resolve(blob);
        }, 'image/png');
    });
}

/**
 * Tries to share content using the native Web Share API.
 * Falls back to just returning false if not supported or actionable.
 */
export async function shareToNativeOS(file: File, title: string, text: string): Promise<boolean> {
    if (navigator.share && navigator.canShare({ files: [file] })) {
        try {
            await navigator.share({
                files: [file],
                title: title,
                text: text,
            });
            return true;
        } catch (error) {
            if ((error as any).name !== 'AbortError') {
                console.error('Error sharing:', error);
            }
            return false;
        }
    }
    return false;
}

// --- Helpers ---

function getGradientColors(difficulty?: string): { top: string, bottom: string } {
    const d = difficulty?.toLowerCase();
    switch (d) {
        case 'hard':
        case 'legendary':
            return { top: '#4c1d95', bottom: '#0f172a' }; // Purple to Slate
        case 'medium':
            return { top: '#f59e0b', bottom: '#78350f' }; // Amber
        default: // Easy or Breadcrumb
            return { top: '#10b981', bottom: '#064e3b' }; // Emerald
    }
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
    const words = text.split(' ');
    let line = '';
    let currentY = y;

    for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        if (testWidth > maxWidth && n > 0) {
            ctx.fillText(line, x, currentY);
            line = words[n] + ' ';
            currentY += lineHeight;
        }
        else {
            line = testLine;
        }
    }
    ctx.fillText(line, x, currentY);
}
