# Job Posting Web Application - Phase 1

Production-ready job posting platform with Next.js frontend and Express backend.

## Project Structure

```
weforyou/
├── backend/          # Express API + MongoDB
└── frontend/         # Next.js App Router (SSR)
```

## Prerequisites

- Node.js 18+ installed
- MongoDB installed locally OR MongoDB Atlas connection string

## Setup Instructions

### 1. Configure MongoDB Connection

Edit `backend/.env` and add your MongoDB connection string:

```env
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/jobportal
PORT=5000
ADMIN_PASSWORD=changeme123
FRONTEND_URL=http://localhost:3000
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd frontend
npm install
```

## Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

Backend will run on http://localhost:5000

### Start Frontend Server

```bash
cd frontend
npm run dev
```

Frontend will run on http://localhost:3000

## Usage

### Admin Access

1. Navigate to http://localhost:3000/admin
2. Enter admin password (from backend/.env)
3. Create, edit, and manage job postings

### Job Pages

- Job pages are accessible at: http://localhost:3000/jobs/[slug]
- Slugs are auto-generated from: title-company-location
- Example: software-engineer-amazon-chennai

## Features

### Backend

- ✅ REST API with Express
- ✅ MongoDB with Mongoose ODM
- ✅ Auto-slug generation
- ✅ Auto-SEO metadata generation
- ✅ JobPosting JSON-LD schema generation
- ✅ Dynamic similar jobs computation
- ✅ Simple admin authentication

### Frontend

- ✅ Next.js 14 with App Router
- ✅ Server-side rendering (SSR)
- ✅ SEO-optimized job pages
- ✅ Admin interface (client component)
- ✅ Mobile-first responsive design
- ✅ TypeScript for type safety

## API Endpoints

### Public (No Auth)

- `GET /api/jobs` - All active jobs
- `GET /api/jobs/:slug` - Single job by slug
- `GET /api/jobs/:slug/similar` - Similar jobs

### Admin (Requires Authorization Header)

- `POST /api/jobs` - Create job
- `PUT /api/jobs/:id` - Update job
- `PATCH /api/jobs/:id/status` - Toggle active status
- `DELETE /api/jobs/:id` - Delete job
- `GET /api/jobs/admin/all` - Get all jobs (including inactive)

## SEO Features

- Dynamic meta titles and descriptions
- JobPosting JSON-LD schema
- Server-side rendering for search engines
- Clean URLs with slug pattern
- No layout shift (CLS optimization)

## Production Deployment

1. Set up MongoDB Atlas cluster
2. Update `backend/.env` with production MongoDB URI
3. Deploy backend to Render, Railway, or DigitalOcean
4. Deploy frontend to Vercel
5. Update `frontend/.env.local` with production backend URL
6. Replace Phase-1 auth with proper JWT/OAuth authentication

## Important Notes

- Phase-1 authentication is NOT production-secure
- Replace simple password auth before production deployment
- Similar jobs are computed dynamically (no static relationships)
- All SEO metadata is auto-generated server-side

## License

Proprietary - All rights reserved
