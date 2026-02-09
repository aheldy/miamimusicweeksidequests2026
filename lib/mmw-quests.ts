
interface BaseQuest {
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

export interface SocialBonus {
    platform: "Instagram" | "TikTok" | "X";
    action: "Story" | "Reel" | "Post";
    hashtag: string;
    points: number;
    description: string;
}

export interface MMWQuest extends Omit<BaseQuest, "steps"> {
    narrative: string;
    primaryObjective: string;
    bonusObjectives: string[];
    socialBonus: SocialBonus;
    steps: string[]; // Keeping compatibility but enriching
    pointsBreakdown: {
        base: number;
        social: number;
        chain: number;
    };
}

export const MMW_QUESTS: Record<string, MMWQuest> = {
    // Tuesday Mar 24
    "do-not-sit-tomas": {
        id: "do-not-sit-tomas",
        title: "Deep House Den",
        description: "The furniture is a lie. Enter the intimate room where the bass hugs you back.",
        narrative: "You've found the sanctuary of deep house. It's not about the VIP tables here; it's about the vibe. The furniture is strictly for decoration—you're here to move.",
        xp: 250, // Total potential
        difficulty: "Medium",
        location: {
            lat: 25.7893,
            lng: -80.1323,
            name: "Do Not Sit On The Furniture",
        },
        primaryObjective: "Scan the QR code at the entrance turnstile or bar.",
        bonusObjectives: [
            "Find the disco shark (or nearest aquatic decoration).",
            "High-five a stranger wearing sunglasses indoors.",
        ],
        socialBonus: {
            platform: "Instagram",
            action: "Story",
            hashtag: "#DoNotSitMMW #SideQuests",
            points: 50,
            description: "Post a story of the red light vibe.",
        },
        pointsBreakdown: { base: 100, social: 50, chain: 100 },
        steps: [
            "Arrive at Do Not Sit On The Furniture",
            "Scan entry QR",
            "Post story for social bonus",
        ],
    },
    "shift-miami-clevelander": {
        id: "shift-miami-clevelander",
        title: "Ocean Drive Energy",
        description: "The heart of South Beach. Day 1 starts with open air and open format.",
        narrative: "Ocean Drive is the spine of Miami Beach, and Clevelander is its beating heart. The tourists are watching, but you're living it.",
        xp: 200,
        difficulty: "Easy",
        location: {
            lat: 25.7809,
            lng: -80.1308,
            name: "Clevelander South Beach",
        },
        primaryObjective: "Check-in via GPS at the outdoor bar.",
        bonusObjectives: [
            "Spot a neon sign that buzzes.",
            "Toast with a frozen drink.",
        ],
        socialBonus: {
            platform: "TikTok",
            action: "Post",
            hashtag: "#ClevelanderMMW",
            points: 50,
            description: "Film a 5s clip of the Ocean Drive crowd.",
        },
        pointsBreakdown: { base: 100, social: 50, chain: 50 },
        steps: ["Arrive at Clevelander", "GPS Check-in", "Upload crowd video"],
    },

    // Wednesday Mar 25
    "sagamore-dj-mag": {
        id: "sagamore-dj-mag",
        title: "Pool Deck Legend",
        description: "Where the industry recovers and rages. DJ Mag takes over.",
        narrative: "The Sagamore isn't just a hotel; it's an institution. If walls could talk, these would drop a beat. You're standing on hallowed ground for pool party history.",
        xp: 300,
        difficulty: "Medium",
        location: {
            lat: 25.7938,
            lng: -80.1287,
            name: "Sagamore Hotel",
        },
        primaryObjective: "Locate the art installation near the pool.",
        bonusObjectives: [
            "Find someone with a VIP wristband.",
            "Spot the DJ Mag logo.",
        ],
        socialBonus: {
            platform: "Instagram",
            action: "Story",
            hashtag: "#SagamoreMMW",
            points: 75,
            description: "Selfie with the pool stage in background.",
        },
        pointsBreakdown: { base: 150, social: 75, chain: 75 },
        steps: ["Enter Sagamore Pool", "Scan Art QR", "Post pool selfie"],
    },

    // Thursday Mar 26
    "resistance-i-hate-models": {
        id: "resistance-i-hate-models",
        title: "Industrial Resurrection",
        description: "M2 brings the warehouse to Washington Ave. Hard techno only.",
        narrative: "Washington Avenue has a new temple of boom. Put on your shades, wear black, and prepare for industrial sounds that rattle your teeth.",
        xp: 350,
        difficulty: "Hard",
        location: {
            lat: 25.7828,
            lng: -80.1315,
            name: "M2 Miami",
        },
        primaryObjective: "Enter the main room during a drop.",
        bonusObjectives: [
            "Find the Resistance neon sign.",
            "Wear all black (honor system).",
        ],
        socialBonus: {
            platform: "X",
            action: "Post",
            hashtag: "#ResistanceMMW",
            points: 100,
            description: "Tweet 'I found the bass' with a dark photo.",
        },
        pointsBreakdown: { base: 150, social: 100, chain: 100 },
        steps: ["Enter M2", "GPS Check-in @ Main Room", "Tweet proof"],
    },
    "strawberry-moon-sls": {
        id: "strawberry-moon-sls",
        title: "Pastel Paradise",
        description: "Goodtime Hotel vibes. Wes Anderson meets house music.",
        narrative: "Everything here is pink, pretty, and ready for a close-up. Don't let the aesthetics fool you; the party hits hard.",
        xp: 225,
        difficulty: "Easy",
        location: {
            lat: 25.7743,
            lng: -80.132,
            name: "Strawberry Moon",
        },
        primaryObjective: "Find the striped towel station.",
        bonusObjectives: ["Order a drink with a fruit garnish.", "Spot a flamingo."],
        socialBonus: {
            platform: "Instagram",
            action: "Story",
            hashtag: "#GoodtimeMMW",
            points: 50,
            description: "Photo matching the pink aesthetic.",
        },
        pointsBreakdown: { base: 125, social: 50, chain: 50 },
        steps: ["Arrive at Strawberry Moon", "Find Towel Station", "Post pink photo"],
    },
    "liv-thursday": {
        id: "liv-thursday",
        title: "High Roller Heaven",
        description: "The ceiling moves. The confetti falls. Welcome to LIV.",
        narrative: "You've seen it in rap videos, now you're on the dancefloor. Try not to get blinded by the sheer amount of sparkles and bottle service sparklers.",
        xp: 300,
        difficulty: "Hard",
        location: {
            lat: 25.8178,
            lng: -80.1228,
            name: "LIV Nightclub",
        },
        primaryObjective: "Capture the moment the confetti blasts.",
        bonusObjectives: [
            "Spot a celebrity (or lookalike).",
            "Get in a photo with the LIV logo.",
        ],
        socialBonus: {
            platform: "Instagram",
            action: "Reel",
            hashtag: "#LIVForever",
            points: 100,
            description: "Video of the light show.",
        },
        pointsBreakdown: { base: 150, social: 100, chain: 50 },
        steps: ["Enter LIV", "Wait for confetti", "Post Reel"],
    },

    // Friday Mar 27
    "resistance-boris": {
        id: "resistance-boris",
        title: "The Joker's Court",
        description: "High-tech minimal with the masked maestro.",
        narrative: "Boris is in the house. The mask is iconic, the beats are precise. Lose yourself in the minimal rhythm.",
        xp: 350,
        difficulty: "Hard",
        location: {
            lat: 25.7828,
            lng: -80.1315,
            name: "M2 Miami",
        },
        primaryObjective: "Spot a Boris mask in the crowd.",
        bonusObjectives: ["Dance for 15 mins non-stop.", "Make a geometric hand sign."],
        socialBonus: {
            platform: "Instagram",
            action: "Story",
            hashtag: "#BorisMMW",
            points: 75,
            description: "Photo of the stage visuals.",
        },
        pointsBreakdown: { base: 175, social: 75, chain: 100 },
        steps: ["Enter M2", "Spot Mask", "Post Story"],
    },
    "national-hotel-hiide": {
        id: "national-hotel-hiide",
        title: "The Longest Pool",
        description: "Infinity vibes at the National. House music all day.",
        narrative: "It's the longest pool in Miami Beach, and today it's the loudest. Walk the length of the water and soak up the sun.",
        xp: 250,
        difficulty: "Medium",
        location: {
            lat: 25.7919,
            lng: -80.1294,
            name: "National Hotel",
        },
        primaryObjective: "Walk from the hotel back door to the end of the pool.",
        bonusObjectives: [
            "High-five a lifeguard (gently).",
            "Find the hidden palm tree hammock.",
        ],
        socialBonus: {
            platform: "TikTok",
            action: "Post",
            hashtag: "#NationalMMW",
            points: 50,
            description: " catwalk strut video by the pool.",
        },
        pointsBreakdown: { base: 125, social: 50, chain: 75 },
        steps: ["Enter National Hotel", "Walk pool length", "Post catwalk video"],
    },

    // Saturday Mar 28
    "space-sunrise": {
        id: "space-sunrise",
        title: "Terrace Sunrise",
        description: "The ultimate Miami rite of passage. Survive till the sun hits.",
        narrative: "Vampires beware. The Terrace at sunrise is where the real ones live. If you have any energy left, leave it all here.",
        xp: 500,
        difficulty: "Hard",
        location: {
            lat: 25.7846,
            lng: -80.1925,
            name: "Club Space",
        },
        primaryObjective: "Take a photo of the sun coming through the parachute roof.",
        bonusObjectives: [
            "Take a photo with someone wearing sunglasses indoors.",
            " hydrate (drink water).",
        ],
        socialBonus: {
            platform: "Instagram",
            action: "Story",
            hashtag: "#SpaceInvader",
            points: 150,
            description: "The 'I survived' morning selfie.",
        },
        pointsBreakdown: { base: 250, social: 150, chain: 100 },
        steps: ["Enter Space", "Survive till 7 AM", "Post sunrise photo"],
    },
    "e11even-marshmello": {
        id: "e11even-marshmello",
        title: "24-Hour Party People",
        description: "It never closes. Trapeze dancers and Marshmello.",
        narrative: "Day or night? It doesn't matter inside E11EVEN. It's a sensory overload of lights, sound, and absurdity.",
        xp: 350,
        difficulty: "Medium",
        location: {
            lat: 25.785,
            lng: -80.1916,
            name: "E11EVEN Miami",
        },
        primaryObjective: "Find the center stage pit.",
        bonusObjectives: ["Spot a trapeze artist.", "Find the rooftop restaurant."],
        socialBonus: {
            platform: "X",
            action: "Post",
            hashtag: "#TeamMello",
            points: 75,
            description: "Photo of the LED ceiling.",
        },
        pointsBreakdown: { base: 175, social: 75, chain: 100 },
        steps: ["Enter E11EVEN", "Find Center Stage", "Post LED photo"],
    },

    // Sunday Mar 29
    "glitterbox-sagamore": {
        id: "glitterbox-sagamore",
        title: "Disco Inferno",
        description: "Glitterbox brings the sparkle to the pools.",
        narrative: "Leave your ego at the door and cover yourself in glitter. This is about love, house, and disco. Be fabulous.",
        xp: 275,
        difficulty: "Easy",
        location: {
            lat: 25.7938,
            lng: -80.1287,
            name: "Sagamore Hotel",
        },
        primaryObjective: "Find a drag queen or disco ball (easy).",
        bonusObjectives: ["Dance with a stranger.", "Wear something shiny."],
        socialBonus: {
            platform: "Instagram",
            action: "Reel",
            hashtag: "#GlitterboxMMW",
            points: 75,
            description: "Dance move boomerang.",
        },
        pointsBreakdown: { base: 125, social: 75, chain: 75 },
        steps: ["Enter Sagamore", "Find Disco Ball", "Post boomerang"],
    },
    "closing-carl-cox": {
        id: "closing-carl-cox",
        title: "The Final Boss",
        description: "Oh Yes, Oh Yes! The king closes out the week.",
        narrative: "This is it. The final boss battle of Miami Music Week. Carl Cox is on the decks. If you have any energy left, leave it all here.",
        xp: 1000,
        difficulty: "Hard",
        location: {
            lat: 25.7828,
            lng: -80.1315,
            name: "M2 Miami",
        },
        primaryObjective: "Record the crowd chanting 'Oh Yes, Oh Yes!'.",
        bonusObjectives: [
            "Hug your rave fam.",
            "Close your eyes and feel the bass.",
        ],
        socialBonus: {
            platform: "Instagram",
            action: "Post",
            hashtag: "#MMWClosing",
            points: 200,
            description: "A heartfelt caption about your week.",
        },
        pointsBreakdown: { base: 500, social: 200, chain: 300 },
        steps: ["Enter Closing Party", "Record Chant", "Post Final Farewell"],
    },
};
