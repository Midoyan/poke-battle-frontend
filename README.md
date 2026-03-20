# Poké Battle Frontend

This is a ready-to-use React + Vite + TypeScript frontend scaffold for the WBS Pokémon battle project.

## What is already implemented

- React Router pages
- Protected routes
- Mock login/register flow
- PokeAPI integration for Pokémon list and details
- Local roster management with localStorage
- Battle page with simple stat-based logic
- Leaderboard page with backend placeholders
- Clear comments where auth/backend code should be connected

## Important

The backend/auth areas are intentionally mocked. Search for these markers in the code:

- `BACKEND / AUTH TEAM`
- `BACKEND TEAM`
- `AUTH TEAM`

## Install

```bash
npm install
npm run dev
```

## Main files to plug later

- `src/services/backendApi.ts`
- `src/context/AuthContext.tsx`

These are the exact places where your teammates' backend and auth code should be connected.
