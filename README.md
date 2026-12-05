# Homework 4 - PostIt (Node.js + PostgreSQL + JWT + Vue)

The JWT is stored in an httpOnly cookie, as in the week 14 lab.

## Setup

1. Create the database once (tables are created automatically when the back-end starts):
   `createdb postit` (or `CREATE DATABASE postit;` in psql)
2. Back-end:
   ```
   cd backend
   cp .env.example .env   # fill in DB_PASSWORD and JWT_SECRET
   npm install
   npm run dev            # http://localhost:3000
   ```
3. Front-end (in a second terminal):
   ```
   cd frontend
   npm install
   npm run dev            # http://localhost:5173
   ```
   The front-end must run on the origin set as `FRONTEND_ORIGIN` in `.env` (CORS with credentials).

## API

| Method | Path | Auth | Notes |
| --- | --- | --- | --- |
| GET | /api/auth/authenticate | no | `{ authenticated: true/false }`, used by the router guard |
| POST | /api/auth/signup | no | `{ email, password }`, sets the JWT cookie |
| POST | /api/auth/login | no | `{ email, password }`, sets the JWT cookie |
| POST | /api/auth/logout | no | removes the JWT cookie |
| GET | /api/posts | JWT cookie | all posts, newest first |
