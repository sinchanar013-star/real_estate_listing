# TODO - RealEstateListing Platform

## Step 1: Project scaffolding
- [x] Create folder structure (frontend/backend).
- [x] Add package.json for backend + frontend.
- [x] Add backend entry point + middleware.

## Step 2: Backend (API)
- [x] Implement Express server.
- [x] Add MongoDB connection wiring (MONGODB_URI).
- [x] Create Property model + endpoints:
  - [x] Public read (list/search, get by id)
  - [x] CRUD for properties (authenticated sellers/agents/admin)
- [x] Create User model + JWT auth + roles.

## Step 3: Front-End (Web UI)
- [x] Home page (browse + search/filter).
- [x] Property details page (image gallery + basic info).
- [x] Login/Register page (demo token display).
- [ ] Dashboard (seller/agent create/edit).
- [x] Contact form wired to backend/email placeholder API.


## Step 4: Integration
- [x] Wire frontend to backend API (proxy /api).
- [ ] Implement real contact submission endpoint.

## Step 5: Testing
- [ ] Add backend smoke tests.
- [ ] Manual testing checklist.

## Step 6: Documentation
- [x] Update README setup/run instructions.
- [ ] Add API documentation (endpoints + schemas).

## Step 7: Deployment notes
- [ ] Provide production deployment steps + env vars.

