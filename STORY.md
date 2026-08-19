# Story: Hello World Web App

## Ticket ID: HW-001

## Summary
As a user, I want to open a browser and see a friendly "Hello, World!" page
so that I can verify the application is running correctly.

## Description
Build a minimal Node.js/Express web application that serves a single HTML page
displaying "Hello, World!" prominently. The app should be production-ready in
structure: a clean entry point, a simple route, a static HTML response, and at
least one passing unit test.

## Acceptance Criteria
1. Running `npm start` starts an HTTP server on port 3000 (configurable via `PORT` env var).
2. `GET /` returns an HTML page that contains the text `Hello, World!` in an `<h1>` tag.
3. `GET /health` returns `{ "status": "ok" }` as JSON (200).
4. `npm test` passes with at least one test covering the `/` route.
5. A `README.md` documents how to install, run, and test the app.
6. The project includes a `.gitignore` that excludes `node_modules/` and `.env`.
7. A `Dockerfile` is provided so the app can be containerised.

## Tech Stack
- **Runtime:** Node.js >= 18
- **Framework:** Express 4.x
- **Test runner:** Vitest (or Jest)
- **Language:** TypeScript (preferred) or plain JavaScript
- **Lint:** ESLint (optional but preferred)

## Out of Scope
- Authentication / authorisation
- Database
- Frontend build tooling (Webpack, Vite, etc.)
- Deployment to cloud (just local + Docker)

## Definition of Done
- All acceptance criteria pass.
- Code is committed to a new GitHub repository named `helloworld-app`.
- Repository is public.
- README is clear enough for a new developer to clone and run in under 2 minutes.
