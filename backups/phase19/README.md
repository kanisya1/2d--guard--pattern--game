# G0329: Guard Pattern Game

A 2D top-down stealth game built with **HTML, CSS, and JavaScript**.

## Game Concept

Infiltrate each sector undetected by studying guard patrol routes, watching their vision cones, and crossing when guards turn away.

## Roadmap

- **Scope:** 6 levels across 20 development phases
- **Current Milestone:** Phase 1 — Initial Project Structure & Core Playable Prototype

## Phase 1 Features

- Playable 2D Canvas game screen (`800x500`)
- Start screen, HUD with Restart button, Caught screen, and Level Clear screen
- Smooth keyboard player movement (`WASD` or `Arrow Keys`, plus `R` to quick-restart)
- One patrolling guard with a visible dashed patrol route, waypoint markers, turn pauses, and a directional vision cone
- Safe start zone, tactical cover pillars (blocking guard line of sight), and extraction goal zone

## Project Structure

```text
.
├── assets/          # Game sprites, audio, and visual assets (future phases)
│   └── README.md
├── index.html       # Main HTML document and UI overlays
├── style.css        # Layout, stealth theme styling, and responsive canvas container
├── game.js          # Game loop, input handling, guard patrol & vision logic, rendering
└── README.md        # Project overview and phase notes
```

## How to Run

1. Open `index.html` directly in any modern web browser, **or** serve the folder with a local static server (e.g., VS Code Live Server or `npx serve`).
2. Click **Start Mission** on the start screen.
3. Move with **Arrow Keys** or **WASD**.
4. Study the guard's patrol path and vision cone, use cover, and reach the green **EXIT** zone without being seen.
