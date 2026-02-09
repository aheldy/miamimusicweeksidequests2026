# SideQuests MMW 2026: Generated Quests

This document outlines the SideQuests generated from the Miami Music Week 2026 Master Events spreadsheet.
These quests have been implemented in `lib/mmw-quests.ts` and integrated into the application's data layer.

## Overview
- **Total Events Processed**: 23
- **Quests Implemented**: 12 (Core Highlights)
- **Total Potential Points**: ~4000+

## Quest List (Highlights)

### Tuesday, Mar 24

#### 1. Do Not Sit On The Furniture: Tomas Station
*   **Quest Title**: Deep House Den
*   **Venue**: Do Not Sit On The Furniture
*   **Narrative**: You've found the sanctuary of deep house. The furniture is strictly for decoration—you're here to move.
*   **Primary Objective**: Scan the QR code at the entrance turnstile or bar.
*   **Bonuses**:
    *   Find the disco shark.
    *   High-five a stranger wearing sunglasses indoors.
*   **Social Bonus**: Story of the red light vibe (#DoNotSitMMW).
*   **Points**: 250 (100 Base + 50 Social + 100 Chain)

#### 2. Shift Miami: Clevelander
*   **Quest Title**: Ocean Drive Energy
*   **Venue**: Clevelander South Beach
*   **Narrative**: Ocean Drive is the spine of Miami Beach, and Clevelander is its beating heart. The tourists are watching, but you're living it.
*   **Primary Objective**: Check-in via GPS at the outdoor bar.
*   **Bonuses**:
    *   Spot a neon sign that buzzes.
    *   Toast with a frozen drink.
*   **Social Bonus**: TikTok of the crowd (#ClevelanderMMW).
*   **Points**: 200

### Wednesday, Mar 25

#### 3. Sagamore Pool Party: DJ Mag
*   **Quest Title**: Pool Deck Legend
*   **Venue**: Sagamore Hotel
*   **Narrative**: You're standing on hallowed ground for pool party history. If walls could talk, these would drop a beat.
*   **Primary Objective**: Locate the art installation near the pool.
*   **Bonuses**:
    *   Find someone with a VIP wristband.
    *   Spot the DJ Mag logo.
*   **Social Bonus**: Selfie with pool stage (#SagamoreMMW).
*   **Points**: 300

### Thursday, Mar 26

#### 4. RESISTANCE: I Hate Models
*   **Quest Title**: Industrial Resurrection
*   **Venue**: M2 Miami
*   **Narrative**: Washington Avenue has a new temple of boom. Put on your shades, wear black, and prepare for industrial sounds.
*   **Primary Objective**: Enter the main room during a drop.
*   **Bonuses**:
    *   Find the Resistance neon sign.
    *   Wear all black.
*   **Social Bonus**: Tweet "I found the bass" with dark photo (#ResistanceMMW).
*   **Points**: 350

#### 5. Strawberry Moon: SLS
*   **Quest Title**: Pastel Paradise
*   **Venue**: Strawberry Moon
*   **Narrative**: Everything here is pink, pretty, and ready for a close-up. Don't let the aesthetics fool you; the party hits hard.
*   **Primary Objective**: Find the striped towel station.
*   **Social Bonus**: Photo matching pink aesthetic (#GoodtimeMMW).
*   **Points**: 225

#### 6. LIV Nightclub: Thursday
*   **Quest Title**: High Roller Heaven
*   **Venue**: LIV Nightclub
*   **Narrative**: You've seen it in rap videos, now you're on the dancefloor. Try not to get blinded by the sparkles.
*   **Primary Objective**: Capture the moment the confetti blasts.
*   **Social Bonus**: Video of light show (#LIVForever).
*   **Points**: 300

### Friday, Mar 27

#### 7. RESISTANCE: Boris Brejcha
*   **Quest Title**: The Joker's Court
*   **Venue**: M2 Miami
*   **Narrative**: Boris is in the house. The mask is iconic, the beats are precise. Lose yourself in the minimal rhythm.
*   **Primary Objective**: Spot a Boris mask in the crowd.
*   **Social Bonus**: Photo of stage visuals (#BorisMMW).
*   **Points**: 350

#### 8. National Hotel: HIIDE
*   **Quest Title**: The Longest Pool
*   **Venue**: National Hotel
*   **Narrative**: It's the longest pool in Miami Beach. Walk the length of the water and soak up the sun.
*   **Primary Objective**: Walk from the hotel back door to the end of the pool.
*   **Social Bonus**: Catwalk strut video (#NationalMMW).
*   **Points**: 250

### Saturday, Mar 28

#### 9. Club Space: Sunrise
*   **Quest Title**: Terrace Sunrise
*   **Venue**: Club Space
*   **Narrative**: Vampires beware. The Terrace at sunrise is where the real ones live. If you're reading this at 6 AM, you're winning.
*   **Primary Objective**: Take a photo of the sun coming through the parachute roof.
*   **Social Bonus**: The "I survived" morning selfie (#SpaceInvader).
*   **Points**: 500

#### 10. E11EVEN: Marshmello
*   **Quest Title**: 24-Hour Party People
*   **Venue**: E11EVEN Miami
*   **Narrative**: It never closes. It's a sensory overload of lights, sound, and absurdity.
*   **Primary Objective**: Find the center stage pit.
*   **Social Bonus**: Photo of LED ceiling (#TeamMello).
*   **Points**: 350

### Sunday, Mar 29

#### 11. Sagamore: Glitterbox
*   **Quest Title**: Disco Inferno
*   **Venue**: Sagamore Hotel
*   **Narrative**: Leave your ego at the door and cover yourself in glitter. Be fabulous.
*   **Primary Objective**: Find a drag queen or disco ball.
*   **Social Bonus**: Dance move boomerang (#GlitterboxMMW).
*   **Points**: 275

#### 12. Closing Party: Carl Cox
*   **Quest Title**: The Final Boss
*   **Venue**: M2 Miami
*   **Narrative**: The final boss battle of Miami Music Week. If you have any energy left, leave it all here.
*   **Primary Objective**: Record the crowd chanting "Oh Yes, Oh Yes!".
*   **Social Bonus**: Heartfelt caption about your week (#MMWClosing).
*   **Points**: 1000

## Implementation Details

The quests are defined in `lib/mmw-quests.ts` with a rich data structure including:
- `narrative`: For immersive storytelling.
- `socialBonus`: Structured data for the social sharing multiplier.
- `pointsBreakdown`: Granular scoring.

These quests are automatically merged into the main `QUESTS` object in `lib/data.ts`, making them immediately available to the map and quest detail views.
