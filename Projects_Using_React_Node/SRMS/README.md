# SRMS (Student Resource Management System) — JSON-backed

A complete, lightweight SRMS with:
- **Node.js + Express** backend with JSON file storage (no database required).
- **React (Vite)** frontend with CRUD for Students, Courses, Enrollments, and Resources.
- Simple auth (email/password) stored in `users.json` (for demo only!).

## Quick Start

### 1) Backend
```bash
cd server
npm install
npm run dev
```
Server runs at http://localhost:4000

### 2) Frontend
```bash
cd client
npm install
npm run dev
```
Vite dev server runs at http://localhost:5173

> Update `client/src/services/api.js` if you change the backend port.

## Features
- Students: create, list, edit, delete
- Courses: create, list, edit, delete
- Enrollments: assign/unassign students to courses
- Resources: upload (link-based), tag to courses
- Dashboard: quick stats
- Auth: demo login; accounts stored in `server/data/users.json` (passwords hashed with bcryptjs)

## Notes
- This is **for learning/demo**. Replace the JSON storage with a DB for production.
- CORS enabled by default.
