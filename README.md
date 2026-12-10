# Aervyn

Aervyn is a React-based flight and travel discovery frontend. It currently includes flight, hotel, and car result experiences, user-facing account screens, saved favourites, and profile views.

The project is a **frontend application**. This repository work does not create a backend, API server, database schema, booking engine, or payment integration. Supabase is used by the browser client for authentication only where configured.

## Technology

- React 19
- Vite
- React Router
- SCSS source files and compiled CSS
- Supabase JavaScript client for frontend authentication

## Getting started

Requirements: Node.js 20.19+ or 22.12+ (required by the Vite version in the lockfile).

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set the following frontend environment variables in `.env.local`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

Only the Supabase project URL and public anon/publishable key belong in a browser application. Never put a service-role key or other secret in a `VITE_` variable.

When these values are absent, the public landing page can still render, while authentication screens explain that Supabase configuration is required.

## Available scripts

```bash
npm run dev       # Start the local Vite development server
npm run build     # Create a production build
npm run preview   # Preview the production build
npm run lint      # Run ESLint
```

## Frontend structure

- `src/components/` — page and reusable UI components
- `src/components/resultPages/` — flight, hotel, and car result/detail experiences
- `src/context/` — authentication, favourites, and profile state
- `src/css/` — page/component stylesheets and their SCSS sources
- `src/data/` — local JSON data
- `src/lib/` — frontend service clients
- `public/` — static images, icons, and data assets

## Current development boundaries

- Booking cards and some discovery content are currently presentation/sample data; they should not be treated as completed live booking functionality.
- OAuth providers must be enabled in the Supabase project and their redirect URLs configured before social sign-in can work.
- Any future live flight, hotel, car, booking, or payment capability will require an explicitly chosen trusted service and integration. Those backend/service integrations are outside the scope of this frontend refactor.
