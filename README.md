# RealEstateListing Platform

Online platform to list, browse, and search real estate properties.

Tech stack: Node.js + Express + MongoDB (Mongoose) + JWT auth + React frontend (Vite).

## Features
- Public property browsing + search/filter
- JWT auth with roles (buyer/seller/agent/admin)
- Seller/agent/admin property CRUD
- Property detail page with contact form (stores message in Mongo; email sending not wired)

## Setup
1. Install Node.js.
2. Create `.env` in `backend/` (see `backend/.env.example`).
3. Run backend:
   - `cd backend && npm i && npm run dev`
4. Run frontend:
   - `cd frontend && npm i && npm run dev`

## Goals
- Public browsing & search
- Role-based listing management
- Property detail pages with images
- Contact form

## Status
- Scaffolding + core backend/frontend will be added.

