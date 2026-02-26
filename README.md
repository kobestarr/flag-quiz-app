# Flag Quiz — Know Your Flags

A mobile-first flag quiz app built with Next.js, designed to help you and your team learn world flags for quiz night. Features glassmorphism UI, smart resurfacing of weak flags, and per-player progress tracking — all client-side with zero backend.

---

## Product Requirements Document (PRD)

### Vision
A polished, addictive flag quiz app that helps teams prepare for pub quiz night. Players should be able to pick it up instantly, track their improvement over time, and focus their practice on flags they struggle with.

### Target Users
- Quiz night teams wanting to drill world flags
- Geography enthusiasts
- Students learning countries and territories
- Anyone with a competitive streak and 5 minutes to spare

### Core Requirements

| Requirement | Status |
|---|---|
| Home screen with mode selection, difficulty, timer toggle | Done |
| Player login (name entry, localStorage) | Done |
| Multiple Choice mode (4 options per question) | Done |
| Type & Search mode (autocomplete suggestions) | Done |
| Easy difficulty (~50 major nations) | Done |
| Medium difficulty (~125 countries) | Done |
| Hard difficulty (196 including territories) | Done |
| 20 questions per round | Done |
| Timer mode (15s/12s/10s per difficulty) | Done |
| Streak counter with fire indicator | Done |
| Per-flag tracking (correct/wrong history per player) | Done |
| Smart resurfacing (weight toward previously wrong flags) | Done |
| End-of-session recap (wrong answers review list) | Done |
| Flag images from flagcdn.com (large, crisp, retina) | Done |
| Back to home button during gameplay | Done |
| Validation messages for missing selections | Done |
| Clean minimal light design, mobile-first responsive | Done |
| DM Sans font, #fafaf9 background, dark accents | Done |
| Glassmorphism UI with animated borders | Done |
| Vercel deployment ready | Done |

### Non-Goals (v1)
- No backend / database — all localStorage
- No multiplayer / real-time competition
- No leaderboards across players
- No account system / auth

---

## Features

### Gameplay
- **Multiple Choice** — 4 options per question, tap to answer
- **Type & Search** — type country name with live autocomplete (max 8 suggestions)
- **Timer mode** — optional per-question countdown (Easy 15s, Medium 12s, Hard 10s)
- **Streak tracking** — consecutive correct answers shown with fire indicator at 2+
- **20 questions per round** — weighted selection from the flag pool

### Difficulty Levels
| Level | Flags | Description |
|---|---|---|
| Easy | 50 | Major nations (US, UK, France, Japan, etc.) |
| Medium | 125 | All sovereign countries |
| Hard | 196 | Everything including territories and dependencies |

### Smart Resurfacing
Questions are not random — they're weighted by your history:
- **Never seen** flags get weight 3 (moderate priority)
- **Always wrong** flags get weight 5 (highest priority — appear ~5x more)
- **Always right** flags get weight 1 (lowest priority)
- Formula: `weight = 5 - (accuracy * 4)`

This means flags you struggle with keep coming back until you learn them.

### Player Tracking
- Name entry on first visit, persisted in localStorage
- Per-flag stats: correct count, wrong count, last seen timestamp
- Stats persist across sessions — your history follows you
- Switch player option on home screen

### End-of-Session Recap
After each round, review every flag you got wrong:
- Flag image + correct country name
- What you answered (or "Timed out")
- Direct path to play again with the same settings

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | App Router, TypeScript, SSR/SSG |
| Tailwind CSS v4 | Utility-first styling with CSS-based config |
| React Context + useReducer | Central state management (no external deps) |
| localStorage | Player data and flag history persistence |
| DM Sans (next/font/google) | Typography with zero FOUT |
| flagcdn.com | Flag images (w320 PNG, 2x retina srcSet) |

---

## Project Structure

```
flag-quiz-app/
  src/
    app/
      layout.tsx              Root layout, DM Sans font
      page.tsx                Single page: GameProvider + screen router + gradient blobs
      globals.css             Tailwind v4 theme, glass utilities, pulse border animation
    components/
      LoginScreen.tsx         Name entry, persists to localStorage
      HomeScreen.tsx          Mode/difficulty/timer selection with validation
      PlayScreen.tsx          Gameplay: flag image, options, timer, both modes
      ResultsScreen.tsx       Score, accuracy, best streak, review button
      RecapScreen.tsx         Wrong answers list with flag images
      FlagImage.tsx           flagcdn.com image with retina srcSet + emoji fallback
    context/
      GameContext.tsx          Central state via useReducer, timer logic, answer recording
    lib/
      types.ts                TypeScript interfaces (FlagEntry, Question, PlayerData, etc.)
      flag-data.ts            196 flags array + difficulty config + pool helper
      storage.ts              localStorage CRUD (SSR-safe with typeof window guard)
      question-engine.ts      Weighted random selection (smart resurfacing algorithm)
```

### Architecture Decisions

| Decision | Choice | Why |
|---|---|---|
| Routing | Single page, screen state | Quiz flow doesn't benefit from URL routing; simpler state management |
| State | React Context + useReducer | One step above raw useState; no Redux/Zustand needed for this scale |
| Styling | Tailwind CSS v4 + CSS custom classes | Utilities for layout, custom classes for glassmorphism |
| Flag images | Plain `<img>` not `next/image` | Avoids remotePatterns config; flagcdn is already optimised |
| Persistence | Single localStorage key | One JSON object (~12KB max); atomic reads/writes |
| Font | next/font/google | Automatic optimisation, no FOUT, no external stylesheet |

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deploy to Vercel

1. Push to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repo
4. Deploy — zero config needed

The app is fully static (no API routes, no server-side data fetching) and works on Vercel's free tier.

---

## Roadmap

### v1.1 — Polish & QA
- [ ] Keyboard shortcuts (Enter to advance, number keys for options)
- [ ] Transition animations between screens (fade/slide)
- [ ] Preload next flag image during current question
- [ ] Accessibility audit (ARIA labels, focus management, screen reader support)
- [ ] PWA support (offline play with service worker)

### v1.2 — Expanded Content
- [ ] Expand to 250+ flags (more territories, sub-national flags)
- [ ] Flag variant modes (historical flags, state/province flags)
- [ ] "Capital Cities" bonus mode
- [ ] Regional filters (e.g., only European flags, only African flags)

### v1.3 — Social & Competitive
- [ ] Local multiplayer (pass-and-play on same device)
- [ ] Shareable results card (screenshot/image export)
- [ ] Personal stats dashboard (accuracy over time, weakest flags, improvement chart)
- [ ] Daily challenge mode (same 20 flags for everyone each day)

### v1.4 — Backend & Accounts (Optional)
- [ ] Supabase or Firebase backend for cloud sync
- [ ] User accounts with email/OAuth
- [ ] Global leaderboard
- [ ] Team competitions

### v2.0 — Platform
- [x] React Native mobile app (Expo SDK 54) — see `../flag-quiz-mobile/`
- [x] iOS App Store submission (Kobi's SGS Flag Quiz) — pending Apple review
- [ ] Spaced repetition algorithm (SM-2) replacing simple weights
- [ ] AI-generated hints ("This flag has a crescent moon...")
- [ ] Custom quiz builder (pick your own flag pool)

---

## Changelog

### v1.0.0 — Initial Release (Feb 2026)

**Gameplay**
- Two game modes: Multiple Choice and Type & Search
- Three difficulty levels: Easy (50), Medium (125), Hard (196 flags)
- 20 questions per round with weighted random selection
- Timer mode with per-difficulty countdowns (15s/12s/10s)
- Streak counter with fire emoji indicator at 2+ consecutive

**Smart Features**
- Smart resurfacing algorithm: `weight = 5 - (accuracy * 4)`
- Per-player flag history tracking in localStorage
- End-of-session recap showing all wrong answers with correct flag + country

**UI/UX**
- Glassmorphism design with frosted glass cards
- Animated pulse border racing anti-clockwise on unselected options
- Gradient background blobs (purple, green, orange, blue)
- DM Sans typography, #fafaf9 stone background
- Mobile-first responsive layout (480px max-width)
- Validation messages for missing game mode / difficulty selection
- Back to home button during gameplay with confirmation dialog
- Flag images from flagcdn.com with 2x retina srcSet and emoji fallback

**Technical**
- Next.js 16 with App Router and TypeScript
- Tailwind CSS v4 with CSS-based theme configuration
- React Context + useReducer for state management
- localStorage persistence with SSR-safe guards
- Zero backend — fully client-side
- Clean production build with zero errors/warnings
