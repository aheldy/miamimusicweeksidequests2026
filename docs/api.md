# SideQuests.io API Documentation

## Base URL
```
https://api.miamisidequests.io
```

## Authentication
All authenticated endpoints require a valid JWT token in the `Authorization` header:
```
Authorization: Bearer <token>
```

---

## Endpoints

### 1. List Quests
**`GET /api/quests`**

Retrieve a paginated list of published quests.

#### Query Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `limit` | integer | No | Number of results (default: 20, max: 100) |
| `offset` | integer | No | Pagination offset (default: 0) |
| `lat` | float | No | Latitude for proximity filtering (future) |
| `lng` | float | No | Longitude for proximity filtering (future) |

#### Response
```json
{
  "quests": [
    {
      "id": "uuid",
      "title": "Downtown Scavenger Hunt",
      "description": "Explore the city's hidden gems",
      "breadcrumbCount": 5,
      "createdAt": "2026-01-03T12:00:00Z"
    }
  ],
  "pagination": {
    "limit": 20,
    "offset": 0,
    "hasMore": true
  }
}
```

---

### 2. Get Quest Details
**`GET /api/quests/:id`**

Retrieve detailed information about a specific quest.

#### Path Parameters
| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | uuid | Quest ID |

#### Response (Unauthenticated)
```json
{
  "quest": {
    "id": "uuid",
    "title": "Downtown Scavenger Hunt",
    "description": "Explore the city's hidden gems",
    "totalBreadcrumbs": 5,
    "createdAt": "2026-01-03T12:00:00Z"
  },
  "userProgress": null,
  "currentBreadcrumb": null
}
```

#### Response (Authenticated, In Progress)
```json
{
  "quest": { /* same as above */ },
  "userProgress": {
    "status": "IN_PROGRESS",
    "currentSequence": 3,
    "startedAt": "2026-01-03T14:00:00Z",
    "completedAt": null
  },
  "currentBreadcrumb": {
    "id": "uuid",
    "content": {
      "text": "Find the red door on Main Street",
      "image_url": "https://..."
    },
    "sequenceOrder": 3,
    "verificationType": "QR_SCAN"
  }
}
```

---

### 3. Join Quest
**`POST /api/quests/:id/join`**

Start a quest. Idempotent - safe to retry.

#### Path Parameters
| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | uuid | Quest ID |

#### Response (Success)
```json
{
  "message": "Quest started successfully",
  "state": {
    "status": "IN_PROGRESS",
    "currentSequence": 1,
    "startedAt": "2026-01-03T14:00:00Z"
  },
  "firstClue": {
    "id": "uuid",
    "content": {
      "text": "Start at the fountain in Central Park"
    },
    "sequenceOrder": 1
  }
}
```

#### Response (Already Joined)
```json
{
  "message": "Already joined this quest",
  "state": { /* existing state */ },
  "firstClue": { /* first breadcrumb */ }
}
```

---

### 4. Verify Breadcrumb
**`POST /api/verify`**

Universal verification endpoint for QR codes, GPS checks, and manual codes.

#### Request Body
```json
{
  "questId": "uuid",
  "verificationPayload": "scanned-qr-data-or-gps-coords",
  "timestamp": "2026-01-03T14:30:00Z",
  "idempotencyKey": "client-generated-uuid",
  "breadcrumbId": "uuid (optional)"
}
```

#### Verification Payload Examples

**QR Code:**
```json
{
  "verificationPayload": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**GPS Proximity:**
```json
{
  "verificationPayload": "{\"lat\": 40.7128, \"lng\": -74.0060}"
}
```

**Manual Code:**
```json
{
  "verificationPayload": "REDBIRD42"
}
```

#### Response (Success, Not Terminal)
```json
{
  "success": true,
  "message": "Breadcrumb found!",
  "nextClue": {
    "id": "uuid",
    "content": {
      "text": "Head to the library"
    },
    "sequenceOrder": 2
  },
  "questCompleted": false
}
```

#### Response (Success, Quest Complete)
```json
{
  "success": true,
  "message": "Quest completed!",
  "nextClue": null,
  "questCompleted": true
}
```

#### Response (Failure)
```json
{
  "success": false,
  "message": "Verification failed. Invalid code or location.",
  "questCompleted": false
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Missing required fields"
}
```

### 401 Unauthorized
```json
{
  "error": "Authentication required"
}
```

### 404 Not Found
```json
{
  "error": "Quest not found"
}
```

### 429 Too Many Requests
```json
{
  "error": "Rate limit exceeded",
  "retryAfter": 60
}
```

### 500 Internal Server Error
```json
{
  "error": "Verification failed"
}
```

---

## Idempotency

All state-changing operations (`POST /api/quests/:id/join`, `POST /api/verify`) support idempotency.

**Client Responsibilities:**
1. Generate a unique UUID for each user action
2. Include it in the `idempotencyKey` field
3. Retry with the SAME key if the request fails

**Server Guarantees:**
- Duplicate requests with the same `idempotencyKey` return the original response
- No duplicate state changes occur

---

## Rate Limits

| Endpoint | Limit |
|----------|-------|
| `GET /api/quests` | 100 req/min per IP |
| `GET /api/quests/:id` | 100 req/min per IP |
| `POST /api/quests/:id/join` | 5 req/min per user |
| `POST /api/verify` | 10 req/min per user |

---

## Webhooks (Future)

Subscribe to quest events:
- `quest.completed` - User finishes a quest
- `breadcrumb.found` - User discovers a breadcrumb

Configuration via admin dashboard (coming soon).
