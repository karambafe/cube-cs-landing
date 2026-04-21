# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start development server
pnpm build        # Build for production (pre-renders all routes as static HTML)
pnpm preview      # Preview production build
pnpm lint         # Run ESLint
pnpm typecheck    # Run vue-tsc type checking
```

CI runs lint and typecheck on every push (Node 22, Ubuntu).

## Architecture

**Nuxt 4 + Vue 3 + TypeScript + Tailwind CSS 4 + Nuxt UI v4** landing page for a CS2 internal tournament. All routes are pre-rendered to static HTML at build time via `routeRules` in `nuxt.config.ts`.

### Pages

- `app/pages/index.vue` — home page: hero, group stage, playoff bracket, team grid
- `app/pages/match/[id].vue` — match detail: score, maps, lineups, FACEIT/demo links
- `app/pages/team/[id].vue` — team detail: roster, win/loss record, match history
- `app/pages/player/[id].vue` — player detail

### Server API layer

Nitro server routes under `server/api/` serve data at build time (pre-rendered via `useFetch`):

- `GET /api/tournament` — tournament metadata
- `GET /api/teams`, `GET /api/teams/[id]`
- `GET /api/matches?stage=&sub_stage=&team_id=&player_id=`, `GET /api/matches/[id]`
- `GET /api/players`, `GET /api/players/[id]`
- `GET /api/groups` — computed group standings (points, round diff, H2H tiebreaker)
- `GET /api/playoffs` — bracket structure

**Data flow**: `shared/data/*.json` → `server/utils/data-source.ts` (raw loaders) → `server/utils/mappers.ts` (transforms `RawMatch`/`RawFaction` into domain types) → `server/repositories/*.repo.ts` (in-memory cache + filtering logic) → API handlers → pages via `useFetch`.

Repositories cache parsed data in module-level variables (no hot reload of JSON at dev time after first load).

### Shared types

`shared/types/` defines all domain interfaces (`Match`, `MatchListItem`, `Team`, `Player`, `GroupTable`, `PlayoffBracket`, etc.) and `shared/types/raw-faceit.ts` for raw FACEIT API shapes. Import from `~~/shared/types`.

### Styling

- `app/assets/css/main.css` — custom green palette (primary) + zinc (neutral) + Public Sans font; CSS variables include `--tournament-surface` used directly in templates
- `app/app.config.ts` — Nuxt UI color overrides (must stay in sync with `main.css`)
- Dark mode forced: `colorMode.preference = 'dark'`

### ESLint rules

`commaDangle: 'never'`, `braceStyle: '1tbs'`
