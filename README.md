# Radio Backend

Backend API for the Radio Streaming Website built with Node.js, Express, TypeScript, and PostgreSQL.

## Features

- 📰 News management (CRUD)
- 📻 Program scheduling
- 💰 Rate card/pricing management
- 🎵 Live streaming metadata from Icecast
- 🗄️ PostgreSQL database with Prisma ORM
- 🔒 Security with Helmet and CORS
- 📝 Request logging with Morgan

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Streaming**: Icecast integration

## Prerequisites

- Node.js 18+ or 20+
- PostgreSQL 14+
- Icecast 2.4+ (optional for development)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Set up the database:
```bash
# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed the database
npm run prisma:seed
```

## Development

Start the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:4000/api`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:seed` - Seed database with sample data
- `npm run prisma:studio` - Open Prisma Studio

## API Endpoints

### News
- `GET /api/news` - Get all news (with pagination)
- `GET /api/news/:id` - Get news by ID
- `GET /api/news/slug/:slug` - Get news by slug
- `POST /api/news` - Create news
- `PUT /api/news/:id` - Update news
- `DELETE /api/news/:id` - Delete news

### Programs
- `GET /api/programs` - Get all programs
- `GET /api/programs/schedule` - Get weekly schedule
- `GET /api/programs/:id` - Get program by ID
- `POST /api/programs` - Create program
- `PUT /api/programs/:id` - Update program
- `DELETE /api/programs/:id` - Delete program

### Rate Cards
- `GET /api/rate-cards` - Get all rate cards
- `GET /api/rate-cards/:id` - Get rate card by ID
- `POST /api/rate-cards` - Create rate card
- `PUT /api/rate-cards/:id` - Update rate card
- `DELETE /api/rate-cards/:id` - Delete rate card

### Streaming Metadata
- `GET /api/metadata/current` - Get current playing track
- `GET /api/metadata/history` - Get recently played tracks
- `GET /api/stream/status` - Get stream status
- `GET /api/stream/url` - Get stream URL

### Health
- `GET /api/health` - API health check

## Environment Variables

See `.env.example` for all available configuration options.

## Database Schema

The database includes the following models:
- **News**: News articles with title, content, category
- **Program**: Radio programs with schedule
- **RateCard**: Advertising packages and pricing
- **MetadataHistory**: Track history from Icecast

## License

MIT
