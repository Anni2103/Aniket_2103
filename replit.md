# Aniket Singh Portfolio & Projects

## Overview

A full-featured React web application with 14+ interactive pages built for ANIKET SINGH, featuring a dark glassmorphism SaaS-style design with animated gradients, glassmorphic cards, and advanced UI/UX.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **Frontend**: React + Vite + TypeScript
- **Styling**: TailwindCSS v4, custom CSS variables, glassmorphism
- **Animation**: Framer Motion
- **Routing**: Wouter
- **Maps**: Leaflet + React-Leaflet
- **API**: Express 5 (API server)
- **Theme**: 6 color themes + dark/light mode via React Context + CSS variables

## Pages

1. **Home** (`/`) — Hero, stats, glassmorphic navigation cards to all pages
2. **Portfolio** (`/portfolio`) — Photo, about, skills, projects, experience, accounts, feedback tabs
3. **Projects** (`/projects`) — Overview of all 13 mini-projects
4. **Login** (`/login`) — Form with validation
5. **Register** (`/register`) — Registration form with validation
6. **Counter** (`/counter`) — Animated counter with step control
7. **Stopwatch** (`/stopwatch`) — SVG animated dial with lap recording
8. **Palindrome** (`/palindrome`) — Visual character comparison
9. **Armstrong** (`/armstrong`) — Math step explanation
10. **Theme Changer** (`/theme`) — 6 themes + dark/light applied globally
11. **Games** (`/games`) — Snake game + Memory Match
12. **Students** (`/students`) — Full CRUD student records table
13. **Alarm Clock** (`/alarm`) — Analog SVG clock + alarm management
14. **Weather & Map** (`/weather`) — City weather + Leaflet map (API key or demo mode)
15. **Chatbot** (`/chatbot`) — Voice-enabled, opens YouTube/etc., TTS
16. **Image Generator** (`/image-gen`) — DALL-E API or demo mode

## Key Commands

- `pnpm --filter @workspace/aniket-portfolio run dev` — start frontend
- `pnpm --filter @workspace/api-server run dev` — start API server

## Architecture Notes

- User photo stored in `artifacts/aniket-portfolio/public/aniket.jpeg`
- Theme system: CSS custom properties on `document.documentElement`, persisted in localStorage
- Weather & Image Gen support API key input (stored in localStorage) for live data
- Voice chatbot uses Web Speech API (browser-native)
- Map uses OpenStreetMap tiles (no API key needed)
