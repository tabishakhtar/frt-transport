# FRT Transport — MERN starter

A responsive corporate website starter for FRT Transport, based on the supplied company profile. Includes React/Vite frontend, Express/MongoDB API, inquiry capture, JWT-protected admin endpoints, and seed-admin instructions.

## Requirements
- Node.js 20+
- MongoDB Atlas connection string

## Run locally

### Backend
```bash
cd server
cp .env.example .env
npm install
npm run dev
```
Set `MONGO_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `.env`. On first startup, the server creates the initial admin account if it does not already exist.

### Frontend
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
Set `VITE_API_URL=http://localhost:5000/api`.

## Deploy
- Deploy `server` to Render. Set its environment variables and configure the MongoDB Atlas network access rules.
- Deploy `client` to Vercel. Set `VITE_API_URL` to the deployed API URL, ending in `/api`.
- Set `CLIENT_ORIGIN` on the backend to the deployed frontend origin.

## Before launch — client confirmations required
1. Confirm whether the tanker capacity range `1,000–15,000` is litres or gallons. The PDF contains both alternatives.
2. Confirm the precise relationship/permission to name Imdaad and Dubai Holding as clients or project partners.
3. Confirm whether the Satwa project is still ongoing and update the dates.
4. Confirm the registered business address, map pin, domain, and preferred WhatsApp number.
5. Confirm which services are delivered directly by FRT and which are through partners. The profile describes several as partnership services.
6. Supply original logo files and approved project/tanker photographs. Replace demo image URLs before launch.

## Included API
- `GET /api/health`
- `POST /api/inquiries` — public inquiry submission
- `POST /api/auth/login` — admin login
- `GET /api/admin/inquiries` — authenticated inquiry list
- `PATCH /api/admin/inquiries/:id` — authenticated status update

This is a launch-ready foundation, not a substitute for final client verification, production testing, legal/privacy review, and real asset replacement.
