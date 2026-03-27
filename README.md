# Level 4 Capstone - Todo App

This project is a full-stack Todo application with authentication and persistent storage.

## Product Description
The app lets users register/login, create todos, mark todos complete, and organize todos with tags. Each user only sees and modifies their own data.

## Live Links
- Frontend URL (Render Static Site): https://level-4-capstone-1.onrender.com
- Backend URL (Render Web Service): https://level-4-capstone.onrender.com
- Backend Health Check: https://level-4-capstone.onrender.com/health


## Architecture Overview
React (Vite SPA) -> Express API -> Prisma ORM -> PostgreSQL

- `client/`: React frontend with protected routes and API integration
- `server/`: Express REST API with JWT auth and Prisma models
- `server/prisma/schema.prisma`: database schema definition

## Database Schema
### User
- `id` (Int, PK)
- `email` (String, unique)
- `passwordHash` (String)
- `createdAt`, `updatedAt`

### Todo
- `id` (Int, PK)
- `title` (String)
- `completed` (Boolean)
- `userId` (FK -> User)
- `tagId` (FK -> Tag, nullable)
- `createdAt`, `updatedAt`

### Tag
- `id` (Int, PK)
- `name` (String)
- `userId` (FK -> User)
- `createdAt`, `updatedAt`
- Unique per user: `[userId, name]`

## API Endpoints
### Auth
- `POST /auth/register`
- `POST /auth/login`

### Todos (Protected)
- `GET /todos`
- `POST /todos`
- `PATCH /todos/:id`
- `DELETE /todos/:id`

### Tags (Protected)
- `GET /tags`
- `POST /tags`
- `DELETE /tags/:id`

## Setup Instructions
### 1) Install dependencies
```bash
cd server
npm install

cd ../client
npm install
```

### 2) Configure environment variables
Copy examples and fill values:
- `server/.env.example` -> `server/.env`
- `client/.env.example` -> `client/.env`

### 3) Database setup
From `server/`:
```bash
npm run prisma:generate
npm run prisma:push
```

### 4) Run locally
Backend from `server/`:
```bash
npm run dev
```

Frontend from `client/`:
```bash
npm run dev
```

## Required Env Vars
### client/.env.example
- `VITE_API_BASE_URL`

### server/.env.example
- `DATABASE_URL`
- `JWT_SECRET`
- `PORT`
- `CORS_ORIGIN`

## Deployment Notes
### Frontend (Render Static Site)
- Build with `npm run build`
- Publish directory: `dist`
- Build command: `npm run build`
- Add env var: `VITE_API_BASE_URL=<your-render-backend-url>`
- Configure rewrite for SPA routes: `/*` -> `/index.html` (status `200`)

### Backend (Render Web Service)
- Root directory: `server`
- Start command: `npm run start`
- Set env vars:
  - `DATABASE_URL=<render-postgres-connection-string>`
  - `JWT_SECRET=<strong-random-secret>`
  - `CORS_ORIGIN=<your-render-frontend-url>`
  - `PORT` is provided by Render automatically

## Troubleshooting
- `401 Unauthorized`: check JWT token in `Authorization: Bearer <token>` header
- CORS error: verify `CORS_ORIGIN` matches current frontend URL
- Prisma connection error: verify `DATABASE_URL` and DB accessibility
- Empty data after refresh: confirm API and DB are both running and migrations are applied

## Presentation Demo Flow
1. Register or login
2. Create a todo and tag
3. Toggle todo completion and refresh the page
4. Confirm data persists from PostgreSQL
