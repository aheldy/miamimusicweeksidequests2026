import { MMW_QUESTS } from "./mmw-quests";

export interface Quest {
    id: string;
    title: string;
    description: string;
    xp: number;
    difficulty: "Easy" | "Medium" | "Hard";
    location: {
        lat: number;
        lng: number;
        name: string;
    };
    steps: string[];
}

export const QUESTS: Record<string, Quest> = {
    // Wynwood Art & Beats (25 pts)
    "wynwood-walls": {
        id: "wynwood-walls",
        title: "Wynwood Walls Secret",
        description: "Find the hidden signature on the newest mural in the main garden.",
        xp: 25,
        difficulty: "Easy",
        location: { lat: 25.8016, lng: -80.1993, name: "Wynwood Walls" },
        steps: ["Enter Wynwood Walls", "Find the main garden mural", "Scan the artist signature"]
    },
    "1-800-lucky": {
        id: "1-800-lucky",
        title: "Lucky Karaoke",
        description: "Find the hidden karaoke room door.",
        xp: 25,
        difficulty: "Medium",
        location: { lat: 25.8025, lng: -80.1990, name: "1-800-LUCKY" },
        steps: ["Enter the market", "Locate the record shop", "Find the secret door"]
    },
    "coyo-taco": {
        id: "coyo-taco",
        title: "Secret Bar",
        description: "Discover the club hidden behind the bathroom corridor.",
        xp: 25,
        difficulty: "Medium",
        location: { lat: 25.8041, lng: -80.2009, name: "Coyo Taco Wynwood" },
        steps: ["Walk past the kitchen", "Find the blue door", "Enter the speakeasy"]
    },
    "panther-coffee": {
        id: "panther-coffee",
        title: "The Roaster",
        description: "Identify the vintage roaster in the center.",
        xp: 25,
        difficulty: "Easy",
        location: { lat: 25.7999, lng: -80.2001, name: "Panther Coffee" },
        steps: ["Order a cold brew", "Find the 1920s roaster", "Scan the QR on the base"]
    },
    "veza-sur": {
        id: "veza-sur",
        title: "Chopp Time",
        description: "Find the library of beers.",
        xp: 25,
        difficulty: "Easy",
        location: { lat: 25.8015, lng: -80.1996, name: "Veza Sur Brewing" },
        steps: ["Enter the taproom", "Locate the bookshelf", "Scan the hidden book"]
    },

    // South Beach Sessions (25 pts)
    "south-pointe": {
        id: "south-pointe",
        title: "The Pier View",
        description: "Walk to the very end of the pier for the view.",
        xp: 25,
        difficulty: "Easy",
        location: { lat: 25.7661, lng: -80.1316, name: "South Pointe Park" },
        steps: ["Walk to the pier", "Reach the end", "Scan the railing code"]
    },
    "joes-stone-crab": {
        id: "joes-stone-crab",
        title: "The Original",
        description: "Find the plaque commemorating the original founding.",
        xp: 25,
        difficulty: "Easy",
        location: { lat: 25.7689, lng: -80.1354, name: "Joe's Stone Crab" },
        steps: ["Go to the takeaway entrance", "Find the history plaque", "Scan for credit"]
    },
    "betsy-orb": {
        id: "betsy-orb",
        title: "The Giant Orb",
        description: "Find the connecting bridge orb.",
        xp: 25,
        difficulty: "Easy",
        location: { lat: 25.7865, lng: -80.1302, name: "The Betsy Hotel" },
        steps: ["Look up in the alley", "Find the giant egg", "Scan the wall marker"]
    },
    "news-cafe": {
        id: "news-cafe",
        title: "Versace's Morning",
        description: "Visit the historic spot on Ocean Drive.",
        xp: 25,
        difficulty: "Easy",
        location: { lat: 25.7806, lng: -80.1312, name: "News Cafe" },
        steps: ["Sit at a sidewalk table", "Order a coffee", "Scan the menu code"]
    },
    "muscle-beach": {
        id: "muscle-beach",
        title: "The Reps",
        description: "Do 10 pullups or cheer someone on.",
        xp: 25,
        difficulty: "Medium",
        location: { lat: 25.7787, lng: -80.1311, name: "Muscle Beach" },
        steps: ["Find the pullup bars", "Spot a workout", "Scan the equipment post"]
    },

    // MMW 2026 Afterparties (50 pts, Selfie Required)
    "mode-downtown": {
        id: "mode-downtown",
        title: "MODE Night",
        description: "Party at the new downtown hotspot.",
        xp: 50,
        difficulty: "Hard",
        location: { lat: 25.7743, lng: -80.1937, name: "MODE" },
        steps: ["Enter the club", "Take selfie with friends & DJ", "Tag @mode.miami", "Upload proof"]
    },
    "club-space": {
        id: "club-space",
        title: "Space Terrace",
        description: "Survive until sunrise at the legendary terrace.",
        xp: 50,
        difficulty: "Hard",
        location: { lat: 25.7846, lng: -80.1925, name: "Club Space" },
        steps: ["Reach the terrace", "Take selfie with sunrise", "Tag @spacemiami", "Upload proof"]
    },
    "floyd-miami": {
        id: "floyd-miami",
        title: "Floyd's Vibe",
        description: "Find the speakeasy vibe.",
        xp: 50,
        difficulty: "Medium",
        location: { lat: 25.7846, lng: -80.1925, name: "Floyd Miami" },
        steps: ["Enter Floyd", "Take selfie with friends & DJ", "Tag @floydmiami", "Upload proof"]
    },
    "jolene-soundroom": {
        id: "jolene-soundroom",
        title: "Jolene Sound",
        description: "Experience the hi-fi sound system.",
        xp: 50,
        difficulty: "Medium",
        location: { lat: 25.7760, lng: -80.1900, name: "Jolene Soundroom" },
        steps: ["Find the disco ball", "Take selfie with friends & DJ", "Tag @jolenesoundroom", "Upload proof"]
    },
    "sable-club": {
        id: "sable-club",
        title: "Sable Nights",
        description: "Enjoy the vinyl lounge in Wynwood.",
        xp: 50,
        difficulty: "Medium",
        location: { lat: 25.8000, lng: -80.1990, name: "Sable Miami" },
        steps: ["Enter the vinyl room", "Take selfie with friends & DJ", "Tag @sablemiami", "Upload proof"]
    },
    ...MMW_QUESTS
};

export function getQuestById(id: string): Quest | null {
    return QUESTS[id] || null;
}

export interface Breadcrumb {
    id: string;
    questId: string;
    content: string;
    author: string; // Anonymous or generated alias
    timestamp: string;
    imageUrl?: string; // Optional photo
}

export const BREADCRUMBS: Breadcrumb[] = [
    {
        id: "b1",
        questId: "club-space",
        content: "Sunrise set was absolutely legendary! 🌅 The terrace energy is unmatched.",
        author: "TechHouseKing",
        timestamp: "2h ago"
    },
    {
        id: "b2",
        questId: "wynwood-walls",
        content: "Found the secret signature! It's near the blue monster mural on the bottom right.",
        author: "ArtVibe26",
        timestamp: "5h ago"
    },
    {
        id: "b3",
        questId: "1-800-lucky",
        content: "Karaoke room 3 has the best AC. Secret door is behind the red curtain!",
        author: "VinylSpinner",
        timestamp: "1d ago"
    }
];

