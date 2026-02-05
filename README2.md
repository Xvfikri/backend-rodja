# Radio Streaming Website

A complete radio streaming website with live audio streaming, news management, program scheduling, and advertising rate cards.

## Project Structure

This project consists of two main parts:

- **radio-backend**: Node.js + Express API server
- **radio-frontend**: Next.js frontend application

## Features

### Backend
- RESTful API with Express.js
- PostgreSQL database with Prisma ORM
- Icecast streaming integration
- News, Programs, and Rate Card management
- Real-time metadata from Icecast

### Frontend
- Next.js 15 with App Router
- Server-side rendering for SEO
- Live audio streaming player
- Real-time metadata updates
- Responsive design with Tailwind CSS

## Quick Start

### Prerequisites
- Node.js 18+ or 20+
- PostgreSQL 14+
- Icecast 2.4+ (optional for development)

### Backend Setup

```bash
cd radio-backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

Backend will run on `http://localhost:4000`

### Frontend Setup

```bash
cd radio-frontend
npm install
cp .env.local.example .env.local
# Edit .env.local with API and stream URLs
npm run dev
```

Frontend will run on `http://localhost:3000`

## Environment Setup

### Backend (.env)
```
DATABASE_URL=postgresql://user:password@localhost:5432/radio_db
ICECAST_URL=http://localhost:8000
ICECAST_ADMIN_USER=admin
ICECAST_ADMIN_PASSWORD=your_password
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXT_PUBLIC_STREAM_URL=http://localhost:8000/stream
```

## Development Workflow

1. Start PostgreSQL database
2. Start Icecast server (optional)
3. Start backend: `cd radio-backend && npm run dev`
4. Start frontend: `cd radio-frontend && npm run dev`
5. Visit `http://localhost:3000`

## API Documentation

See `radio-backend/README.md` for detailed API documentation.

## Architecture

See `architecture.md` for detailed system architecture, data flows, and integration patterns.

## Tech Stack

### Backend
- Node.js + Express
- TypeScript
- PostgreSQL + Prisma
- Icecast integration

### Frontend
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS

## License

MIT
