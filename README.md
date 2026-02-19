# Flag Quiz — Know Your Flags

A mobile-first flag quiz app built with Next.js, designed to help you and your team learn world flags for quiz night.

## Features

- **Two game modes** — Multiple Choice (pick from 4) or Type & Search (autocomplete)
- **Three difficulty levels** — Easy (50 major nations), Medium (125 countries), Hard (196 including territories)
- **Smart resurfacing** — flags you get wrong appear more often in future rounds
- **Per-player tracking** — correct/wrong history per flag stored in localStorage
- **Timer mode** — optional countdown (15s/12s/10s per difficulty)
- **Streak counter** — tracks consecutive correct answers
- **End-of-session recap** — review all wrong answers with correct flag + country
- **Flag images** — crisp PNGs from flagcdn.com with retina support and emoji fallback
- **Glassmorphism UI** — frosted glass cards with animated pulse borders
- **Player login** — simple name entry, persisted across sessions

## Tech Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4**
- **localStorage** for all persistence (no backend)
- **DM Sans** font via `next/font/google`
- **flagcdn.com** for flag images

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

Push to GitHub and connect to [Vercel](https://vercel.com) — zero config needed.

## Project Structure

```
src/
  app/           — layout, page, global styles
  components/    — LoginScreen, HomeScreen, PlayScreen, ResultsScreen, RecapScreen, FlagImage
  context/       — GameContext (central state via useReducer)
  lib/           — flag-data (196 flags), storage, question-engine, types
```

## Changelog

### v1.0.0 — Initial Release
- Full quiz flow: login > settings > play > results > recap
- 196 flags across 3 difficulty levels
- Multiple Choice and Type & Search game modes
- Smart resurfacing algorithm (weighted random based on accuracy)
- Per-player localStorage persistence
- Timer mode with countdown bar
- Glassmorphism UI with gradient background blobs
- Animated pulse border on unselected options
- Validation messages for missing selections
- Mobile-first responsive design (480px max-width)
