# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start development server
pnpm build        # Build for production (pre-renders / as static HTML)
pnpm preview      # Preview production build
pnpm lint         # Run ESLint
pnpm typecheck    # Run vue-tsc type checking
```

CI runs lint and typecheck on every push (Node 22, Ubuntu).

## Architecture

**Nuxt 4 + Vue 3 + TypeScript + Tailwind CSS 4 + Nuxt UI v4** landing page for a CS2 internal tournament.

- `app/pages/index.vue` — the sole page; pre-rendered as static HTML at build time
- `app/components/` — Vue components with auto-import (no explicit imports needed)
- `app/assets/css/main.css` — custom green palette (primary) + slate (neutral) + Public Sans font
- `shared/data/` — tournament JSON: `internal_teams.json` (8 teams) and `matches.json` (CS2 match results with full player rosters)

**Data layer**: no API or server routes — data is imported directly from `shared/data/` JSON files and rendered at build time.

**Color tokens**: primary = green, neutral = slate (configured in `nuxt.config.ts`; overridden with custom CSS variables in `main.css`).

**ESLint rules**: `commaDangle: 'never'`, `braceStyle: '1tbs'`.
