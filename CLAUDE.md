# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Arcade Vault** - An online gaming platform for competing for high scores. Built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS 4.

## Commands

```bash
# Development
npm run dev          # Start dev server with Turbopack

# Build & Production
npm run build        # Production build
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint (uses next/core-web-vitals + next/typescript configs)
```

## Architecture

### Tech Stack
- **Framework**: Next.js 16.5.0 (App Router, experimental features enabled)
- **UI**: React 19.3.1, Tailwind CSS 4.3.3
- **Language**: TypeScript 5 (strict mode)
- **Font**: Geist Sans & Geist Mono via next/font/google
- **Linting**: ESLint 10 with eslint-config-next

### Next.js Config (`next.config.ts`)
Experimental features enabled:
- `agentFeedback` - For AI agent integration
- `cacheComponents` - Component caching
- `partialPrefetching` - Partial route prefetching
- Turbopack with `@tailwindcss/turbopack` loader for CSS

### Project Structure
```
app/
├── layout.tsx      # Root layout with Geist fonts, metadata
├── page.tsx        # Home page (default Next.js template)
├── globals.css     # Tailwind v4 imports, CSS variables for theming
├── favicon.ico
public/             # Static assets (SVGs)
```

### TypeScript Config (`tsconfig.json`)
- Target: ES2017
- Strict mode enabled
- Path alias: `@/*` → `./*`
- Next.js plugin for type generation

### ESLint Config (`eslint.config.mjs`)
- Extends `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`
- Global ignores for `.next/`, `out/`, `build/`, `next-env.d.ts`

### Styling (`app/globals.css`)
- Tailwind v4 `@import "tailwindcss"`
- CSS variables for light/dark theme (`--background`, `--foreground`)
- `@theme inline` mapping for Tailwind colors
- Dark mode via `prefers-color-scheme` media query

## Development Notes

- Uses **Spec Driven Design** (see README.md) - follows `/spec` and `/spec-impl` workflows
- Skills from `Klerith/fernando-skills` are used
- No test framework configured yet
- No `.blocks/` directory exists yet (reusable script blocks per AGENTS.md)

## Git
- No git repository initialized yet
- `.gitignore` covers Node, Next.js, build outputs, env files, Vercel, TypeScript