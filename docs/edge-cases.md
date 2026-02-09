# Edge Cases & Handling Notes

## Idempotency Patterns

### Client-Side Responsibilities
- Generate a unique UUID for every physical user action (QR scan, button press)
- Store this UUID locally until response is confirmed
- Retry with the SAME UUID if network fails

### Server-Side Guarantees
- Check `quest_events.idempotency_key` before processing
- If found: Return cached response (200 or 400) immediately
- If new: Process + store result atomically

## Verification Edge Cases

### 1. QR Code Spoofing
**Risk**: User shares QR code image with friend.

**Mitigation**:
- QR contains high-entropy random token (not sequential IDs)
- Token is hashed (SHA-256) in database
- Optional: Add timestamp + signature (JWT) to QR payload

### 2. GPS Drift
**Risk**: User is 5 meters away but GPS reports 50m error.

**Mitigation**:
- Allow configurable `radiusMeters` per breadcrumb
- Recommend 20-30m radius for outdoor locations
- Consider fallback to manual code entry

### 3. Concurrent Requests
**Risk**: User taps "Verify" button rapidly.

**Mitigation**:
- Frontend debounces button (1-2 second cooldown)
- Backend uses database transactions (serializable isolation)
- Idempotency key prevents duplicate state changes

### 4. Abandoned Quests
**Risk**: User starts quest, never finishes.

**Mitigation**:
- `UserQuestState.status = ABANDONED` (manual or auto after X days)
- Query optimization: Index on `status` field
- Optional: Cleanup job for old abandoned states

### 5. Quest Edits After Publication
**Risk**: Creator edits breadcrumbs while users are mid-quest.

**Mitigation**:
- `Quest.version` field (optimistic locking)
- Option 1: Lock quests after first user joins
- Option 2: Create new quest version, migrate users

## Privacy Considerations

### Location Data
- **Never store**: User's GPS trail
- **Only store**: Verification timestamp + breadcrumb ID
- **Optional**: Aggregate heatmaps (anonymized, >10 users)

### User Profiles
- Minimal PII: Only `authProviderId` (opaque token)
- No usernames, emails, or avatars in core schema
- Profile data (if needed) should be in separate `user_profiles` table

## Rate Limiting

### Recommended Limits
- `/api/verify`: 10 requests/minute per user
- `/api/quests`: 100 requests/minute per IP
- `/api/quests/[id]/join`: 5 requests/minute per user

### Implementation
- Use middleware (e.g., `next-rate-limit` or Cloudflare)
- Return `429 Too Many Requests` with `Retry-After` header

## Database Constraints

### Critical Indexes
- `quest_events.idempotency_key` (UNIQUE, for fast lookups)
- `user_quest_states.userId_questId` (UNIQUE, prevents duplicate joins)
- `breadcrumbs.questId_sequenceOrder` (UNIQUE, ensures no gaps)

### Cascade Deletes
- Deleting a `Quest` → Deletes all `Breadcrumbs`, `UserQuestStates`, `QuestEvents`
- Deleting a `User` → Deletes their `UserQuestStates` and `QuestEvents`
- Deleting a `Breadcrumb` → Sets `QuestEvent.breadcrumbId` to NULL (audit trail preserved)

## Error Handling

### Client-Friendly Messages
- ❌ "Invalid verification data" → ✅ "Code not recognized. Try scanning again."
- ❌ "Quest not found" → ✅ "This quest is no longer available."
- ❌ "Unauthorized" → ✅ "Please log in to continue."

### Logging
- Log all verification failures with:
  - `userId`, `questId`, `breadcrumbId`
  - Timestamp
  - Failure reason (invalid code, wrong sequence, etc.)
- Use structured logging (JSON) for easy querying

## Future Considerations

### Multi-Player Quests
- Add `team_id` to `UserQuestState`
- Breadcrumb verification requires N/M team members

### Dynamic Breadcrumbs
- Store `content` as template: `"Find the {{color}} door"`
- Generate per-user variations on quest start

### Offline Mode
- Client caches quest data
- Queue verification requests
- Sync when online (idempotency prevents duplicates)
