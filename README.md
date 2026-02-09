# SideQuests.io Backend Architecture

Complete backend implementation for a mobile-first, QR-driven quest platform.

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL database
- Auth provider (Supabase/Clerk)

### Setup
```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your DATABASE_URL

# Apply database schema
npx prisma migrate dev --name init

# Generate Prisma client
npx prisma generate

# Start development server
npm run dev
```

## Architecture Overview

### Database Schema
- **Users**: Minimal identity (auth provider ID only)
- **Quests**: Adventure containers with status tracking
- **Breadcrumbs**: Sequential steps with flexible verification
- **UserQuestStates**: Progress tracking per user/quest
- **QuestEvents**: Immutable audit log with idempotency

See [schema.prisma](file:///Users/Heldy/Desktop/SideQuests.io/prisma/schema.prisma) for full details.

### Core Logic
- **Verification Engine** ([lib/verification.ts](file:///Users/Heldy/Desktop/SideQuests.io/lib/verification.ts))
  - QR code validation (SHA-256 hashing)
  - GPS proximity checks (Haversine formula)
  - Manual code verification
  - Atomic state transitions

### API Routes
- `GET /api/quests` - List published quests
- `GET /api/quests/:id` - Quest details + user progress
- `POST /api/quests/:id/join` - Start quest (idempotent)
- `POST /api/verify` - Universal verification endpoint

## Documentation

- **[API Reference](file:///Users/Heldy/Desktop/SideQuests.io/docs/api.md)** - Complete endpoint documentation
- **[Edge Cases](file:///Users/Heldy/Desktop/SideQuests.io/docs/edge-cases.md)** - Production considerations
- **[Walkthrough](file:///Users/Heldy/.gemini/antigravity/brain/42e0aaf5-8b82-4cd6-82b5-1791c55a68dc/walkthrough.md)** - Implementation details

## Key Features

### Idempotency
All state-changing operations use unique keys to prevent duplicate processing. Safe to retry failed requests.

### Privacy-First
- No location tracking (verification only)
- Minimal user data (auth ID only)
- No social features or follower graphs

### Anti-Cheat
- Breadcrumbs revealed one at a time
- Hashed verification tokens
- Sequential progression enforcement

### Mobile-Optimized
- Latency-conscious API design
- Offline-resilient with retry support
- Minimal payload sizes

## Production Checklist

- [ ] Configure PostgreSQL database
- [ ] Integrate auth provider (Supabase/Clerk)
- [ ] Set up rate limiting middleware
- [ ] Configure CORS for mobile app
- [ ] Add monitoring/logging (Sentry, LogRocket)
- [ ] Run security audit
- [ ] Load testing (k6, Artillery)

## Development

### Database Migrations
```bash
# Create migration
npx prisma migrate dev --name description

# Apply to production
npx prisma migrate deploy
```

### Prisma Studio
```bash
npx prisma studio
# Opens GUI at http://localhost:5555
```

## License
MIT
