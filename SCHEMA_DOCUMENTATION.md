# Prisma Schema Documentation

## Overview

This document describes the database schema for the Radio Streaming Website. The schema is designed for PostgreSQL and uses Prisma ORM for type-safe database access.

---

## Database Models

### 1. AdminUser

**Purpose:** Manages administrative users who can create and manage content.

**Table Name:** `admin_users`

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | Integer | Yes | Auto-increment | Primary key |
| email | String(255) | Yes | - | Unique email address |
| username | String(100) | Yes | - | Unique username |
| password | String(255) | Yes | - | Hashed password (bcrypt) |
| fullName | String(255) | Yes | - | Full name of admin |
| role | String(50) | Yes | "admin" | User role (admin, super_admin, editor) |
| isActive | Boolean | Yes | true | Account status |
| lastLogin | DateTime | No | null | Last login timestamp |
| createdAt | DateTime | Yes | now() | Record creation time |
| updatedAt | DateTime | Yes | Auto | Last update time |

**Relations:**
- `news` - One-to-many with News (author)
- `programs` - One-to-many with Program (creator)
- `rateCards` - One-to-many with RateCard (creator)

**Indexes:**
- `email` - For login lookups
- `username` - For login lookups
- `role` - For role-based queries
- `isActive` - For filtering active users

**Roles:**
- `admin` - Can create/edit content
- `super_admin` - Full system access
- `editor` - Can edit but not delete

---

### 2. News

**Purpose:** Stores news articles and announcements.

**Table Name:** `news`

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | Integer | Yes | Auto-increment | Primary key |
| title | String(255) | Yes | - | Article title |
| slug | String(255) | Yes | - | URL-friendly unique identifier |
| content | Text | Yes | - | Full article content |
| excerpt | String(500) | No | null | Short summary |
| imageUrl | String(500) | No | null | Featured image URL |
| category | String(50) | Yes | "general" | Article category |
| status | String(20) | Yes | "published" | Publication status |
| publishedAt | DateTime | Yes | now() | Publication date |
| createdAt | DateTime | Yes | now() | Record creation time |
| updatedAt | DateTime | Yes | Auto | Last update time |
| authorId | Integer | No | null | Foreign key to AdminUser |

**Relations:**
- `author` - Many-to-one with AdminUser (optional, on delete: set null)

**Indexes:**
- `slug` - For URL lookups (unique)
- `category` - For filtering by category
- `status` - For filtering by status
- `publishedAt` - For chronological sorting
- `authorId` - For author queries

**Categories:**
- `general` - General news
- `announcement` - Official announcements
- `programs` - Program-related news
- `events` - Event announcements
- `staff` - Staff updates

**Statuses:**
- `draft` - Not yet published
- `published` - Live on website
- `archived` - No longer active

---

### 3. Program

**Purpose:** Manages radio program schedules.

**Table Name:** `programs`

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | Integer | Yes | Auto-increment | Primary key |
| name | String(255) | Yes | - | Program name |
| description | Text | No | null | Program description |
| host | String(255) | Yes | - | Host name |
| imageUrl | String(500) | No | null | Program image URL |
| dayOfWeek | String(20) | Yes | - | Day of week |
| startTime | String(8) | Yes | - | Start time (HH:MM:SS) |
| endTime | String(8) | Yes | - | End time (HH:MM:SS) |
| isActive | Boolean | Yes | true | Program status |
| createdAt | DateTime | Yes | now() | Record creation time |
| updatedAt | DateTime | Yes | Auto | Last update time |
| createdById | Integer | No | null | Foreign key to AdminUser |

**Relations:**
- `createdBy` - Many-to-one with AdminUser (optional, on delete: set null)

**Indexes:**
- `dayOfWeek` - For daily schedule queries
- `isActive` - For filtering active programs
- `createdById` - For creator queries

**Days of Week:**
- `monday`, `tuesday`, `wednesday`, `thursday`, `friday`, `saturday`, `sunday`

**Time Format:**
- 24-hour format: `HH:MM:SS`
- Example: `06:00:00` (6 AM), `18:30:00` (6:30 PM)

---

### 4. RateCard

**Purpose:** Stores advertising packages and pricing.

**Table Name:** `rate_cards`

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | Integer | Yes | Auto-increment | Primary key |
| packageName | String(255) | Yes | - | Package name |
| description | Text | No | null | Package description |
| duration | Integer | Yes | - | Ad duration in seconds (0 for non-time-based) |
| timeSlot | String(50) | Yes | - | Time slot category |
| price | Decimal(15,2) | Yes | - | Package price |
| currency | String(3) | Yes | "IDR" | Currency code (ISO 4217) |
| features | String[] | Yes | - | Array of features |
| isActive | Boolean | Yes | true | Package status |
| createdAt | DateTime | Yes | now() | Record creation time |
| updatedAt | DateTime | Yes | Auto | Last update time |
| createdById | Integer | No | null | Foreign key to AdminUser |

**Relations:**
- `createdBy` - Many-to-one with AdminUser (optional, on delete: set null)

**Indexes:**
- `timeSlot` - For filtering by time slot
- `isActive` - For filtering active packages
- `createdById` - For creator queries

**Time Slots:**
- `prime` - Peak listening hours (6-9 AM, 5-7 PM)
- `regular` - Normal hours
- `off-peak` - Low traffic hours

**Currency Codes:**
- `IDR` - Indonesian Rupiah
- `USD` - US Dollar
- `EUR` - Euro

---

### 5. MetadataHistory

**Purpose:** Tracks streaming metadata and playback history.

**Table Name:** `metadata_history`

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | Integer | Yes | Auto-increment | Primary key |
| artist | String(255) | Yes | - | Artist name |
| title | String(255) | Yes | - | Track title |
| album | String(255) | No | null | Album name |
| duration | Integer | No | null | Track duration in seconds |
| playedAt | DateTime | Yes | now() | When track was played |
| listeners | Integer | Yes | 0 | Number of listeners |

**Indexes:**
- `playedAt` - For chronological queries
- `artist` - For artist searches
- `title` - For track searches

**No Relations:** This table is independent and populated from Icecast metadata.

---

## Entity Relationships

### Diagram

```
AdminUser (1) ──────< (N) News
    │
    ├──────< (N) Program
    │
    └──────< (N) RateCard

MetadataHistory (independent)
```

### Relationship Details

1. **AdminUser → News**
   - Type: One-to-Many
   - Foreign Key: `News.authorId`
   - On Delete: SET NULL (preserve news if admin deleted)
   - Optional: Yes (news can exist without author)

2. **AdminUser → Program**
   - Type: One-to-Many
   - Foreign Key: `Program.createdById`
   - On Delete: SET NULL (preserve program if admin deleted)
   - Optional: Yes (program can exist without creator)

3. **AdminUser → RateCard**
   - Type: One-to-Many
   - Foreign Key: `RateCard.createdById`
   - On Delete: SET NULL (preserve rate card if admin deleted)
   - Optional: Yes (rate card can exist without creator)

---

## Timestamps

All models include automatic timestamp management:

- **createdAt**: Automatically set when record is created
- **updatedAt**: Automatically updated on every modification

---

## Indexes

Indexes are strategically placed to optimize common queries:

### Primary Indexes
- All `id` fields (automatic primary key index)

### Unique Indexes
- `AdminUser.email`
- `AdminUser.username`
- `News.slug`

### Performance Indexes
- Category/status filters
- Date-based queries
- Foreign key relationships
- Search fields (artist, title)

---

## Data Types

### String Types
- **VarChar(N)**: Fixed maximum length strings
- **Text**: Unlimited length text

### Numeric Types
- **Integer**: Whole numbers
- **Decimal(15,2)**: Precise decimal numbers (for currency)

### Date/Time Types
- **DateTime**: Timestamp with timezone

### Boolean Types
- **Boolean**: true/false values

### Array Types
- **String[]**: Array of strings (PostgreSQL native)

---

## Migration Commands

### Generate Prisma Client
```bash
npx prisma generate
```

### Create Migration
```bash
npx prisma migrate dev --name add_admin_user_and_relations
```

### Apply Migration (Production)
```bash
npx prisma migrate deploy
```

### Reset Database (Development)
```bash
npx prisma migrate reset
```

### View Database
```bash
npx prisma studio
```

---

## Example Queries

### Create Admin User
```typescript
const admin = await prisma.adminUser.create({
  data: {
    email: 'admin@radio.com',
    username: 'admin',
    password: hashedPassword, // Use bcrypt
    fullName: 'Admin User',
    role: 'admin',
  },
});
```

### Create News with Author
```typescript
const news = await prisma.news.create({
  data: {
    title: 'Breaking News',
    slug: 'breaking-news',
    content: 'Full content here...',
    category: 'announcement',
    authorId: admin.id,
  },
});
```

### Get News with Author
```typescript
const newsWithAuthor = await prisma.news.findMany({
  include: {
    author: {
      select: {
        id: true,
        fullName: true,
        email: true,
      },
    },
  },
});
```

### Get Admin with All Content
```typescript
const adminWithContent = await prisma.adminUser.findUnique({
  where: { id: 1 },
  include: {
    news: true,
    programs: true,
    rateCards: true,
  },
});
```

---

## Security Considerations

### Password Hashing
Always hash passwords before storing:
```typescript
import bcrypt from 'bcrypt';

const hashedPassword = await bcrypt.hash(plainPassword, 10);
```

### Sensitive Data
Never expose in API responses:
- `AdminUser.password`
- Full email addresses (use masked versions)

### Soft Deletes
Consider using `isActive` flags instead of hard deletes for:
- AdminUser (preserve content authorship)
- News (preserve for archives)
- Programs (preserve for history)

---

## Best Practices

1. **Always use transactions** for multi-table operations
2. **Use select** to limit returned fields
3. **Use include** for relations only when needed
4. **Index foreign keys** for better join performance
5. **Validate data** before database operations
6. **Use enums** for fixed value sets (role, status, etc.)
7. **Set proper cascade rules** (SET NULL vs CASCADE)

---

## Future Enhancements

Potential schema additions:

1. **Comments System**
   - Model: `Comment`
   - Relations: News, AdminUser

2. **Media Library**
   - Model: `Media`
   - Relations: News, Program

3. **Analytics**
   - Model: `PageView`, `StreamSession`
   - Track user engagement

4. **Playlist Management**
   - Model: `Playlist`, `Track`
   - Manage music rotation

5. **Advertising Campaigns**
   - Model: `Campaign`, `AdSpot`
   - Track ad performance

---

## Support

For Prisma documentation:
- Official Docs: https://www.prisma.io/docs
- Schema Reference: https://www.prisma.io/docs/reference/api-reference/prisma-schema-reference

For project-specific questions:
- See: `/home/cyber/Documents/Rodja/radio-backend/README.md`
