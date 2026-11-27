# HabitHub – Habit Tracker with Streaks
MERN Stack Capstone Project (Project No. 27)

## Features
- Registration, login, logout and refresh-token flow
- bcrypt password hashing and JWT access/refresh tokens
- User and Admin roles (RBAC)
- Habit create, read, update and delete
- Daily check-ins with duplicate prevention
- Current and longest streak calculations
- Weekly/monthly completion reports using MongoDB aggregation
- Admin overview of users and habit activity
- React routing, controlled forms, Context API and protected pages
- Centralized backend error handling and HTTP status codes

## Tech stack
Backend: Node.js, Express, MongoDB, Mongoose, bcryptjs, jsonwebtoken
Frontend: React, Vite, react-router-dom, Context API, Fetch API

## Requirements
- Node.js 18+
- MongoDB local installation or MongoDB Atlas database
- npm

## Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
```
Update `backend/.env` with your MongoDB connection string and long random JWT secrets.
```bash
npm run dev
```
Backend runs at `http://localhost:5000`.

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Frontend runs at the URL printed by Vite (usually `http://localhost:5173`).

## Environment variables
Backend `.env`:
- `PORT`: backend port
- `MONGO_URI`: MongoDB connection string
- `JWT_ACCESS_SECRET`: long random secret used for access tokens
- `JWT_REFRESH_SECRET`: different long random secret for refresh tokens
- `CLIENT_URL`: frontend origin
- `ADMIN_EMAIL`: optional email that receives the Admin role on registration

Frontend `.env`:
- `VITE_API_URL`: backend API base URL, e.g. `http://localhost:5000/api`

Never upload `.env` files or real secrets to GitHub. `.env.example` files are safe templates.

## First admin
Set `ADMIN_EMAIL` in backend `.env` to the email address you will use to register. That account will receive the Admin role. Do not publish this email or your secrets in a public repository.

## API overview
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET/POST /api/habits`
- `GET/PUT/DELETE /api/habits/:id`
- `POST /api/habits/:id/checkins`
- `GET /api/reports/summary?period=week|month`
- `GET /api/admin/overview` (Admin only)

All protected endpoints require `Authorization: Bearer <accessToken>`.

## Postman
Import `postman/HabitHub.postman_collection.json` into Postman. Set collection variables:
- `baseUrl` = `http://localhost:5000/api`
- `accessToken` = token returned by login/register
- `habitId` = an existing habit ID

## Database relationship
- One User has many Habits.
- One User has many CheckIns.
- One Habit has many CheckIns.
- CheckIn stores references to both User and Habit.

See `docs/ER_Diagram.md`.

## Deployment notes
Deploy the backend and frontend separately (for example, backend on Render and frontend on Vercel). Set environment variables in each hosting dashboard. Use the deployed backend URL as `VITE_API_URL` in the frontend. Add the deployed frontend origin to `CLIENT_URL` in the backend. Use MongoDB Atlas for a hosted database.

## Important
This ZIP is a source-code starter project. Before submission, install dependencies, configure your own database and secrets, run and test every feature, capture screenshots, import and execute the Postman collection, and deploy the app. Do not claim deployment until you have actually deployed it.
