# UMU TechFest 2025

A modern React TypeScript frontend with Express + Prisma backend for the UMU TechFest 2025 event website.

## Project Structure

```
├── frontend/          # React + TypeScript + Vite
├── backend/           # Express + Prisma + JWT Auth
└── package.json       # Root package with scripts to run both
```

## Getting Started

### 1. Install all dependencies
```bash
npm run install:all
```

### 2. Set up environment variables
```bash
# Copy example env file in backend
cp backend/.env.example backend/.env
```

### 3. Set up database
```bash
npm run db:setup
```

### 4. Start development servers
```bash
npm run dev
```

This will start:
- Frontend on http://localhost:5173
- Backend on http://localhost:3001

## Individual Commands

### Frontend only
```bash
cd frontend
npm run dev
```

### Backend only
```bash
cd backend
npm run dev
```

### Database management
```bash
cd backend
npm run db:studio    # Open Prisma Studio
npm run db:migrate   # Run migrations
```

## Tech Stack

### Frontend
- React 18 + TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- GSAP + Three.js for animations
- Axios for API calls

### Backend
- Express.js + TypeScript
- Prisma ORM with SQLite
- JWT authentication
- bcrypt for password hashing

## Features

- JWT-based authentication
- Dark/light mode toggle
- Responsive design
- Loading animations
- Protected routes
- User registration and login