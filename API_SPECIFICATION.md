# REST API Specification

## Base URL
```
http://localhost:4000/api
```

## Common Response Format

All API responses follow this structure:

```json
{
  "success": true | false,
  "data": { ... } | null,
  "error": "Error message" | null
}
```

---

## 1. News API

### 1.1 Get All News (with Pagination)

**Endpoint:** `GET /news`

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| page | integer | No | 1 | Page number |
| limit | integer | No | 10 | Items per page (max: 100) |
| category | string | No | - | Filter by category |
| search | string | No | - | Search in title and content |

**Request Example:**
```http
GET /api/news?page=1&limit=10&category=announcement&search=launch
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "news": [
      {
        "id": 1,
        "title": "Radio Station Grand Opening",
        "slug": "radio-station-grand-opening",
        "content": "We are excited to announce the grand opening of our radio station! Join us for live music, interviews, and more.",
        "excerpt": "Join us for our grand opening celebration",
        "imageUrl": "/images/news/opening.jpg",
        "category": "announcement",
        "publishedAt": "2026-02-01T10:00:00.000Z",
        "createdAt": "2026-01-30T08:00:00.000Z",
        "updatedAt": "2026-01-30T08:00:00.000Z"
      },
      {
        "id": 2,
        "title": "New Morning Show Launches",
        "slug": "new-morning-show-launches",
        "content": "Starting next week, tune in to our brand new morning show with host Sarah Johnson.",
        "excerpt": "New morning show with Sarah Johnson",
        "imageUrl": "/images/news/morning-show.jpg",
        "category": "programs",
        "publishedAt": "2026-01-28T14:30:00.000Z",
        "createdAt": "2026-01-27T10:00:00.000Z",
        "updatedAt": "2026-01-27T10:00:00.000Z"
      }
    ],
    "pagination": {
      "total": 50,
      "page": 1,
      "limit": 10,
      "totalPages": 5
    }
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Invalid page number. Page must be greater than 0."
}
```

---

### 1.2 Get News by ID

**Endpoint:** `GET /news/:id`

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | News article ID |

**Request Example:**
```http
GET /api/news/1
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Radio Station Grand Opening",
    "slug": "radio-station-grand-opening",
    "content": "We are excited to announce the grand opening of our radio station! Join us for live music, interviews, and more. This is a full article with multiple paragraphs...",
    "excerpt": "Join us for our grand opening celebration",
    "imageUrl": "/images/news/opening.jpg",
    "category": "announcement",
    "publishedAt": "2026-02-01T10:00:00.000Z",
    "createdAt": "2026-01-30T08:00:00.000Z",
    "updatedAt": "2026-01-30T08:00:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "News not found"
}
```

---

### 1.3 Get News by Slug

**Endpoint:** `GET /news/slug/:slug`

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| slug | string | Yes | URL-friendly slug |

**Request Example:**
```http
GET /api/news/slug/radio-station-grand-opening
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Radio Station Grand Opening",
    "slug": "radio-station-grand-opening",
    "content": "We are excited to announce the grand opening of our radio station!...",
    "excerpt": "Join us for our grand opening celebration",
    "imageUrl": "/images/news/opening.jpg",
    "category": "announcement",
    "publishedAt": "2026-02-01T10:00:00.000Z",
    "createdAt": "2026-01-30T08:00:00.000Z",
    "updatedAt": "2026-01-30T08:00:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "News not found"
}
```

---

### 1.4 Create News Article

**Endpoint:** `POST /news`

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Breaking News: New DJ Joins Team",
  "slug": "breaking-news-new-dj-joins-team",
  "content": "We're thrilled to announce that DJ Mike Chen has joined our team. With over 10 years of experience...",
  "excerpt": "DJ Mike Chen joins our team",
  "imageUrl": "/images/news/new-dj.jpg",
  "category": "announcement",
  "publishedAt": "2026-02-01T15:00:00.000Z"
}
```

**Field Validation:**

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| title | string | Yes | Max 255 characters |
| slug | string | Yes | Max 255 characters, unique, URL-safe |
| content | string | Yes | - |
| excerpt | string | No | Max 500 characters |
| imageUrl | string | No | Max 500 characters, valid URL |
| category | string | No | Max 50 characters, default: "general" |
| publishedAt | datetime | No | ISO 8601 format, default: now |

**Success Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": 51,
    "title": "Breaking News: New DJ Joins Team",
    "slug": "breaking-news-new-dj-joins-team",
    "content": "We're thrilled to announce that DJ Mike Chen has joined our team...",
    "excerpt": "DJ Mike Chen joins our team",
    "imageUrl": "/images/news/new-dj.jpg",
    "category": "announcement",
    "publishedAt": "2026-02-01T15:00:00.000Z",
    "createdAt": "2026-02-01T15:10:20.000Z",
    "updatedAt": "2026-02-01T15:10:20.000Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Validation error: title is required"
}
```

**Error Response (409 Conflict):**
```json
{
  "success": false,
  "error": "News with this slug already exists"
}
```

---

### 1.5 Update News Article

**Endpoint:** `PUT /news/:id`

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | News article ID |

**Request Body:**
```json
{
  "title": "Updated: New DJ Joins Team",
  "content": "Updated content with more details...",
  "category": "staff"
}
```

**Note:** All fields are optional. Only provided fields will be updated.

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 51,
    "title": "Updated: New DJ Joins Team",
    "slug": "breaking-news-new-dj-joins-team",
    "content": "Updated content with more details...",
    "excerpt": "DJ Mike Chen joins our team",
    "imageUrl": "/images/news/new-dj.jpg",
    "category": "staff",
    "publishedAt": "2026-02-01T15:00:00.000Z",
    "createdAt": "2026-02-01T15:10:20.000Z",
    "updatedAt": "2026-02-01T15:25:30.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "News not found"
}
```

---

### 1.6 Delete News Article

**Endpoint:** `DELETE /news/:id`

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | News article ID |

**Request Example:**
```http
DELETE /api/news/51
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "News deleted successfully"
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "News not found"
}
```

---

## 2. Programs API

### 2.1 Get All Programs

**Endpoint:** `GET /programs`

**Request Example:**
```http
GET /api/programs
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Morning Drive",
      "description": "Start your day with the best music and news",
      "host": "Sarah Johnson",
      "imageUrl": "/images/programs/morning-drive.jpg",
      "dayOfWeek": "monday",
      "startTime": "06:00:00",
      "endTime": "09:00:00",
      "isActive": true,
      "createdAt": "2026-01-20T10:00:00.000Z",
      "updatedAt": "2026-01-20T10:00:00.000Z"
    },
    {
      "id": 2,
      "name": "Lunch Break",
      "description": "Midday music to energize your lunch",
      "host": "Mike Chen",
      "imageUrl": "/images/programs/lunch-break.jpg",
      "dayOfWeek": "monday",
      "startTime": "12:00:00",
      "endTime": "14:00:00",
      "isActive": true,
      "createdAt": "2026-01-20T10:00:00.000Z",
      "updatedAt": "2026-01-20T10:00:00.000Z"
    }
  ]
}
```

**Error Response (500 Internal Server Error):**
```json
{
  "success": false,
  "error": "Failed to fetch programs"
}
```

---

### 2.2 Get Weekly Schedule

**Endpoint:** `GET /programs/schedule`

**Request Example:**
```http
GET /api/programs/schedule
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "schedule": {
      "monday": [
        {
          "id": 1,
          "name": "Morning Drive",
          "description": "Start your day with the best music and news",
          "host": "Sarah Johnson",
          "imageUrl": "/images/programs/morning-drive.jpg",
          "dayOfWeek": "monday",
          "startTime": "06:00:00",
          "endTime": "09:00:00",
          "isActive": true,
          "createdAt": "2026-01-20T10:00:00.000Z",
          "updatedAt": "2026-01-20T10:00:00.000Z"
        },
        {
          "id": 3,
          "name": "Lunch Break",
          "description": "Midday music to energize your lunch",
          "host": "Mike Chen",
          "imageUrl": "/images/programs/lunch-break.jpg",
          "dayOfWeek": "monday",
          "startTime": "12:00:00",
          "endTime": "14:00:00",
          "isActive": true,
          "createdAt": "2026-01-20T10:00:00.000Z",
          "updatedAt": "2026-01-20T10:00:00.000Z"
        }
      ],
      "tuesday": [
        {
          "id": 2,
          "name": "Morning Drive",
          "description": "Start your day with the best music and news",
          "host": "Sarah Johnson",
          "imageUrl": "/images/programs/morning-drive.jpg",
          "dayOfWeek": "tuesday",
          "startTime": "06:00:00",
          "endTime": "09:00:00",
          "isActive": true,
          "createdAt": "2026-01-20T10:00:00.000Z",
          "updatedAt": "2026-01-20T10:00:00.000Z"
        }
      ],
      "wednesday": [],
      "thursday": [],
      "friday": [
        {
          "id": 4,
          "name": "Evening Jazz",
          "description": "Smooth jazz for your evening commute",
          "host": "Diana Ross",
          "imageUrl": "/images/programs/evening-jazz.jpg",
          "dayOfWeek": "friday",
          "startTime": "17:00:00",
          "endTime": "19:00:00",
          "isActive": true,
          "createdAt": "2026-01-20T10:00:00.000Z",
          "updatedAt": "2026-01-20T10:00:00.000Z"
        }
      ],
      "saturday": [],
      "sunday": []
    }
  }
}
```

---

### 2.3 Get Program by ID

**Endpoint:** `GET /programs/:id`

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Program ID |

**Request Example:**
```http
GET /api/programs/1
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Morning Drive",
    "description": "Start your day with the best music and news",
    "host": "Sarah Johnson",
    "imageUrl": "/images/programs/morning-drive.jpg",
    "dayOfWeek": "monday",
    "startTime": "06:00:00",
    "endTime": "09:00:00",
    "isActive": true,
    "createdAt": "2026-01-20T10:00:00.000Z",
    "updatedAt": "2026-01-20T10:00:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Program not found"
}
```

---

### 2.4 Create Program

**Endpoint:** `POST /programs`

**Request Body:**
```json
{
  "name": "Night Beats",
  "description": "Electronic and dance music all night long",
  "host": "DJ Alex",
  "imageUrl": "/images/programs/night-beats.jpg",
  "dayOfWeek": "saturday",
  "startTime": "22:00:00",
  "endTime": "02:00:00",
  "isActive": true
}
```

**Field Validation:**

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| name | string | Yes | Max 255 characters |
| description | string | No | - |
| host | string | Yes | Max 255 characters |
| imageUrl | string | No | Max 500 characters |
| dayOfWeek | string | Yes | One of: monday, tuesday, wednesday, thursday, friday, saturday, sunday |
| startTime | string | Yes | Format: HH:MM:SS (24-hour) |
| endTime | string | Yes | Format: HH:MM:SS (24-hour) |
| isActive | boolean | No | Default: true |

**Success Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": 6,
    "name": "Night Beats",
    "description": "Electronic and dance music all night long",
    "host": "DJ Alex",
    "imageUrl": "/images/programs/night-beats.jpg",
    "dayOfWeek": "saturday",
    "startTime": "22:00:00",
    "endTime": "02:00:00",
    "isActive": true,
    "createdAt": "2026-02-01T15:30:00.000Z",
    "updatedAt": "2026-02-01T15:30:00.000Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Validation error: Invalid dayOfWeek. Must be one of: monday, tuesday, wednesday, thursday, friday, saturday, sunday"
}
```

---

### 2.5 Update Program

**Endpoint:** `PUT /programs/:id`

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Program ID |

**Request Body:**
```json
{
  "name": "Night Beats Extended",
  "endTime": "03:00:00"
}
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 6,
    "name": "Night Beats Extended",
    "description": "Electronic and dance music all night long",
    "host": "DJ Alex",
    "imageUrl": "/images/programs/night-beats.jpg",
    "dayOfWeek": "saturday",
    "startTime": "22:00:00",
    "endTime": "03:00:00",
    "isActive": true,
    "createdAt": "2026-02-01T15:30:00.000Z",
    "updatedAt": "2026-02-01T15:45:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Program not found"
}
```

---

### 2.6 Delete Program

**Endpoint:** `DELETE /programs/:id`

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Program ID |

**Request Example:**
```http
DELETE /api/programs/6
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Program deleted successfully"
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Program not found"
}
```

---

## 3. Rate Card API

### 3.1 Get All Rate Cards

**Endpoint:** `GET /rate-cards`

**Request Example:**
```http
GET /api/rate-cards
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "rateCards": [
      {
        "id": 1,
        "packageName": "Prime Time Spot - 30s",
        "description": "30-second advertisement during peak listening hours (6-9 AM, 5-7 PM)",
        "duration": 30,
        "timeSlot": "prime",
        "price": "500000.00",
        "currency": "IDR",
        "features": [
          "Peak hours exposure",
          "High listener reach",
          "Repeated 5x daily"
        ],
        "isActive": true,
        "createdAt": "2026-01-20T10:00:00.000Z",
        "updatedAt": "2026-01-20T10:00:00.000Z"
      },
      {
        "id": 2,
        "packageName": "Regular Spot - 30s",
        "description": "30-second advertisement during regular hours",
        "duration": 30,
        "timeSlot": "regular",
        "price": "300000.00",
        "currency": "IDR",
        "features": [
          "Good exposure",
          "Repeated 3x daily",
          "Flexible scheduling"
        ],
        "isActive": true,
        "createdAt": "2026-01-20T10:00:00.000Z",
        "updatedAt": "2026-01-20T10:00:00.000Z"
      }
    ]
  }
}
```

---

### 3.2 Get Rate Card by ID

**Endpoint:** `GET /rate-cards/:id`

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Rate card ID |

**Request Example:**
```http
GET /api/rate-cards/1
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "packageName": "Prime Time Spot - 30s",
    "description": "30-second advertisement during peak listening hours (6-9 AM, 5-7 PM)",
    "duration": 30,
    "timeSlot": "prime",
    "price": "500000.00",
    "currency": "IDR",
    "features": [
      "Peak hours exposure",
      "High listener reach",
      "Repeated 5x daily"
    ],
    "isActive": true,
    "createdAt": "2026-01-20T10:00:00.000Z",
    "updatedAt": "2026-01-20T10:00:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Rate card not found"
}
```

---

### 3.3 Create Rate Card

**Endpoint:** `POST /rate-cards`

**Request Body:**
```json
{
  "packageName": "Weekend Special - 60s",
  "description": "60-second advertisement during weekend prime time",
  "duration": 60,
  "timeSlot": "prime",
  "price": 750000,
  "currency": "IDR",
  "features": [
    "Weekend prime time",
    "Extended duration",
    "High engagement",
    "Repeated 4x daily"
  ],
  "isActive": true
}
```

**Field Validation:**

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| packageName | string | Yes | Max 255 characters |
| description | string | No | - |
| duration | integer | Yes | Seconds, must be > 0 |
| timeSlot | string | Yes | One of: prime, regular, off-peak |
| price | decimal | Yes | Must be > 0, max 15 digits, 2 decimals |
| currency | string | No | 3 characters, default: "IDR" |
| features | array | Yes | Array of strings |
| isActive | boolean | No | Default: true |

**Success Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": 6,
    "packageName": "Weekend Special - 60s",
    "description": "60-second advertisement during weekend prime time",
    "duration": 60,
    "timeSlot": "prime",
    "price": "750000.00",
    "currency": "IDR",
    "features": [
      "Weekend prime time",
      "Extended duration",
      "High engagement",
      "Repeated 4x daily"
    ],
    "isActive": true,
    "createdAt": "2026-02-01T16:00:00.000Z",
    "updatedAt": "2026-02-01T16:00:00.000Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Validation error: price must be greater than 0"
}
```

---

### 3.4 Update Rate Card

**Endpoint:** `PUT /rate-cards/:id`

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Rate card ID |

**Request Body:**
```json
{
  "price": 800000,
  "features": [
    "Weekend prime time",
    "Extended duration",
    "High engagement",
    "Repeated 5x daily",
    "Social media promotion"
  ]
}
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 6,
    "packageName": "Weekend Special - 60s",
    "description": "60-second advertisement during weekend prime time",
    "duration": 60,
    "timeSlot": "prime",
    "price": "800000.00",
    "currency": "IDR",
    "features": [
      "Weekend prime time",
      "Extended duration",
      "High engagement",
      "Repeated 5x daily",
      "Social media promotion"
    ],
    "isActive": true,
    "createdAt": "2026-02-01T16:00:00.000Z",
    "updatedAt": "2026-02-01T16:15:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Rate card not found"
}
```

---

### 3.5 Delete Rate Card

**Endpoint:** `DELETE /rate-cards/:id`

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Rate card ID |

**Request Example:**
```http
DELETE /api/rate-cards/6
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Rate card deleted successfully"
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Rate card not found"
}
```

---

## 4. Streaming Metadata API

### 4.1 Get Current Metadata

**Endpoint:** `GET /metadata/current`

**Description:** Fetches the currently playing track information from Icecast server.

**Request Example:**
```http
GET /api/metadata/current
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "artist": "The Beatles",
    "title": "Hey Jude",
    "album": "The Beatles 1967-1970",
    "listeners": 127,
    "bitrate": 128,
    "format": "audio/mpeg",
    "timestamp": "2026-02-01T15:23:45.123Z"
  }
}
```

**Error Response (503 Service Unavailable):**
```json
{
  "success": false,
  "error": "Failed to fetch Icecast metadata: Connection refused"
}
```

**Error Response (500 Internal Server Error):**
```json
{
  "success": false,
  "error": "No active stream source"
}
```

---

### 4.2 Get Metadata History

**Endpoint:** `GET /metadata/history`

**Description:** Retrieves recently played tracks.

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| limit | integer | No | 10 | Number of tracks to return (max: 100) |

**Request Example:**
```http
GET /api/metadata/history?limit=5
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "history": [
      {
        "id": 123,
        "artist": "The Beatles",
        "title": "Hey Jude",
        "album": "The Beatles 1967-1970",
        "duration": 431,
        "playedAt": "2026-02-01T14:23:15.000Z",
        "listeners": 127
      },
      {
        "id": 122,
        "artist": "Queen",
        "title": "Bohemian Rhapsody",
        "album": "A Night at the Opera",
        "duration": 354,
        "playedAt": "2026-02-01T14:15:30.000Z",
        "listeners": 142
      },
      {
        "id": 121,
        "artist": "Pink Floyd",
        "title": "Comfortably Numb",
        "album": "The Wall",
        "duration": 382,
        "playedAt": "2026-02-01T14:08:45.000Z",
        "listeners": 135
      }
    ]
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Invalid limit parameter. Must be between 1 and 100."
}
```

---

### 4.3 Get Stream Status

**Endpoint:** `GET /stream/status`

**Description:** Checks if the Icecast stream is currently online.

**Request Example:**
```http
GET /api/stream/status
```

**Success Response (200 OK) - Stream Online:**
```json
{
  "success": true,
  "data": {
    "isOnline": true,
    "listeners": 127,
    "bitrate": 128,
    "serverStart": "2026-02-01T06:00:00.000Z"
  }
}
```

**Success Response (200 OK) - Stream Offline:**
```json
{
  "success": true,
  "data": {
    "isOnline": false,
    "listeners": 0
  }
}
```

---

### 4.4 Get Stream URL

**Endpoint:** `GET /stream/url`

**Description:** Returns the Icecast stream URL for clients.

**Request Example:**
```http
GET /api/stream/url
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "streamUrl": "http://localhost:8000/stream"
  }
}
```

---

## 5. Health Check API

### 5.1 API Health Check

**Endpoint:** `GET /health`

**Description:** Verifies that the API server is running.

**Request Example:**
```http
GET /api/health
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "API is healthy",
  "timestamp": "2026-02-01T15:30:00.123Z"
}
```

---

## Common Error Responses

### 400 Bad Request
Returned when the request contains invalid data or missing required fields.

```json
{
  "success": false,
  "error": "Validation error: [specific error message]"
}
```

### 404 Not Found
Returned when the requested resource does not exist.

```json
{
  "success": false,
  "error": "[Resource] not found"
}
```

### 409 Conflict
Returned when there's a conflict with existing data (e.g., duplicate slug).

```json
{
  "success": false,
  "error": "Resource with this identifier already exists"
}
```

### 500 Internal Server Error
Returned when an unexpected server error occurs.

```json
{
  "success": false,
  "error": "Internal server error",
  "stack": "[stack trace in development mode only]"
}
```

### 503 Service Unavailable
Returned when an external service (like Icecast) is unavailable.

```json
{
  "success": false,
  "error": "Service temporarily unavailable: [specific error]"
}
```

---

## Data Types Reference

### News Object
```typescript
{
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  imageUrl?: string;
  category: string;
  publishedAt: string; // ISO 8601 datetime
  createdAt: string;   // ISO 8601 datetime
  updatedAt: string;   // ISO 8601 datetime
}
```

### Program Object
```typescript
{
  id: number;
  name: string;
  description?: string;
  host: string;
  imageUrl?: string;
  dayOfWeek: "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";
  startTime: string;  // HH:MM:SS format
  endTime: string;    // HH:MM:SS format
  isActive: boolean;
  createdAt: string;  // ISO 8601 datetime
  updatedAt: string;  // ISO 8601 datetime
}
```

### RateCard Object
```typescript
{
  id: number;
  packageName: string;
  description?: string;
  duration: number;  // seconds
  timeSlot: "prime" | "regular" | "off-peak";
  price: string;     // Decimal as string
  currency: string;  // 3-letter code
  features: string[];
  isActive: boolean;
  createdAt: string; // ISO 8601 datetime
  updatedAt: string; // ISO 8601 datetime
}
```

### Metadata Object
```typescript
{
  artist: string;
  title: string;
  album?: string;
  listeners: number;
  bitrate: number;
  format: string;
  timestamp: string; // ISO 8601 datetime
}
```

### MetadataHistory Object
```typescript
{
  id: number;
  artist: string;
  title: string;
  album?: string;
  duration?: number;  // seconds
  playedAt: string;   // ISO 8601 datetime
  listeners: number;
}
```

---

## Testing the API

### Using cURL

**Get all news:**
```bash
curl -X GET http://localhost:4000/api/news
```

**Create news article:**
```bash
curl -X POST http://localhost:4000/api/news \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Article",
    "slug": "test-article",
    "content": "This is a test article",
    "category": "test"
  }'
```

**Get current metadata:**
```bash
curl -X GET http://localhost:4000/api/metadata/current
```

### Using Postman

Import the following collection structure:
- Base URL: `http://localhost:4000/api`
- Create folders for: News, Programs, Rate Cards, Metadata
- Add requests as documented above

---

## Rate Limiting (Future Enhancement)

Currently, there is no rate limiting implemented. For production, consider:
- 100 requests per minute per IP for read operations
- 20 requests per minute per IP for write operations
- Different limits for authenticated vs. anonymous users

---

## Authentication (Future Enhancement)

Currently, all endpoints are open. For production, implement:
- JWT-based authentication
- Role-based access control (RBAC)
- Admin-only access for POST/PUT/DELETE operations
- Public read access for GET operations

---

## Versioning

Current API version: **v1**

Future versions will be accessible via:
- URL path: `/api/v2/news`
- Header: `Accept: application/vnd.radio.v2+json`

---

## Support

For issues or questions:
- Check the main README: `/home/cyber/Documents/Rodja/README.md`
- Backend README: `/home/cyber/Documents/Rodja/radio-backend/README.md`
- Architecture document in artifacts
