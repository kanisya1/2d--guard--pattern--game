# 2D Guard Pattern Game — Ancient Castle Edition

A complete 2D top-down medieval stealth-action game built with **HTML5 Canvas, CSS3, and Vanilla JavaScript**, featuring **10 Castle Levels**, **3 Boss Challenges**, animated medieval character sprites, a Game Shop, Daily Rewards, Achievements, Leaderboard, and an Interactive Tutorial.

---

## Game Overview

Step into the boots of an infiltrating knight sneaking through an Ancient Medieval Castle. Study patrolling castle soldiers, stay hidden behind stone brick walls and outside yellow vision cones, collect gold coins, keys, and power-ups, complete sector mission objectives, and extract through the castle gates before time runs out.

---

## Controls & Shortcuts

| Key / Input | Action |
| :--- | :--- |
| `W` `A` `S` `D` or `↑` `↓` `←` `→` | Move knight smoothly in 8 directions |
| `P` or `Esc` | Pause / Resume game (or return to Main Menu) |
| `M` | Toggle sound effects on / off |
| `H` | Open Help & Game Guide (auto-pauses mid-level) |
| `R` | Restart current mode (Campaign or Boss Challenge) |
| `Enter` / `Space` | Quick retry on Game Over or Victory screen |

---

## Levels & Boss Challenges

### 10 Castle Campaign Levels
1. **Sector 1: Training Area** (`30s`, `1` guard) — Reach the castle exit safely (`+50` objective).
2. **Sector 2: Warehouse** (`35s`, `2` guards) — Collect `3` coins and extract (`+75` objective).
3. **Sector 3: Security Hall** (`40s`, `2` guards) — Grab the golden key and unlock the exit (`+75` objective).
4. **Sector 4: Vault Corridor** (`45s`, `2` guards) — Collect `3` coins, `1` boost, and the key (`+100` objective).
5. **Sector 5: Night Base** (`50s`, `3` guards) — Activate the switch and collect the key (`+125` objective).
6. **Sector 6: Final Headquarters** (`55s`, `3` guards) — Activate terminal, `4` coins, and key (`+150` objective).
7. **Sector 7: Cryo Vault** (`58s`, `3` guards) — Collect `4` coins and the cryo key (`+165` objective).
8. **Sector 8: Reactor Core** (`60s`, `3` guards) — Flip terminal, `4` coins, and `1` boost (`+180` objective).
9. **Sector 9: Laser Spire** (`62s`, `4` guards) — Activate switch, `4` coins, and spire key (`+200` objective).
10. **Sector 10: Omega Citadel** (`68s`, `4` guards) — Activate switch, `5` coins, `1` boost, and key (`+250` objective).

### 3 Special Boss Challenges
1. **Boss 1: Ancient Throne Room** (`70s`) — Outmaneuver the **Royal Warden** boss and colonnade sentries in the grand hall (`+250` objective + `+200` boss bonus).
2. **Boss 2: Underground Castle Dungeon** (`72s`) — Slip past the **Iron Jailer** boss using hidden dungeon passages (`+300` objective + `+250` boss bonus).
3. **Boss 3: Royal Treasure Chamber** (`75s`) — Outwit the **Vault Overlord** boss and loot the royal treasury (`+350` objective + `+300` boss bonus).

---

## Major Features (Phases 1–20)

- **Medieval Character Sprites & Animations:** Transparent-background `48x48` multi-frame 2D PNG sprite sheets (`down`, `up`, `left`, `right` × `idle`, `walk`, `run`) for the Player Knight (`6` skin variants), `3` Castle Soldier types, and `3` unique Boss characters.
- **Ancient Castle Environment:** Flagstone tile floors, running-bond stone brick walls, wooden doors, wrought-iron locked portcullis gates, royal hall carpets, flickering wall torches, medieval lanterns, treasure chests, barrels, oak tables, thrones, and secret passages.
- **Stealth & Patrol Engine:** Real-time raycast vision cones blocked by stone walls, dashed patrol routes with corner pause indicators, and alert tracking.
- **Health, Lives, Timer & Scoring:** `100` HP (`50` damage per hit with brief invulnerability), `3` lives, countdown timers, `+25` coin pickups, `+100` base clear points, `+5` pts/sec time bonus, and mission rewards.
- **Collectibles & Power-Ups:** Gold Coins, Golden Keys, Security Switches, Speed Boost (`6s`), Shield (`6s`), and `+50 HP` Medkits.
- **Game Shop & Daily Rewards:** Unified coin wallet shared across gameplay, 7-day Daily Login Bonus calendar (with Day 7 `+30` coin special bonus), and `6` unlockable Knight skins.
- **Achievements & Leaderboard:** `7` unlockable trophies with non-blocking queued toast notifications, plus per-level & per-boss Best Score and Fastest Clear Time tracking.
- **Interactive Tutorial & Help:** 8-step interactive tutorial with live movement sandbox, HUD element highlights, Skip/Finish/Replay support, and in-game Help (`H`).
- **Web Audio & Settings:** Procedural Web Audio sound effects and ambient music pulse with Sound ON/OFF, Music ON/OFF, Master Volume slider, tab-visibility auto-mute, and `localStorage` save/reset management.

---

## Running Locally

1. Open [index.html](index.html) directly in any modern web browser (Chrome, Edge, Firefox, Safari), **or** serve the project directory with a local static web server (e.g., VS Code Live Server or `npx serve .`).
2. Click **📘 Tutorial** on the Main Menu for a guided 8-step walkthrough, or click **New Game** / **Level Selection** / **⚔️ Boss Challenges** to begin playing immediately.

---

## Project Structure

```text
.
├── assets/
│   ├── README.md
│   └── sprites/
│       ├── boss_jailer.png
│       ├── boss_overlord.png
│       ├── boss_warden.png
│       ├── guard_crossbow.png
│       ├── guard_halberdier.png
│       ├── guard_pikeman.png
│       ├── knight_amber_recon.png
│       ├── knight_crimson_viper.png
│       ├── knight_default.png
│       ├── knight_emerald_ghost.png
│       ├── knight_obsidian_gold.png
│       └── knight_violet_phantom.png
├── index.html       # Semantic layout, HUD cards, and all game menu overlays
├── style.css        # Ancient Castle styling, sprite shop thumbnails, responsive rules
├── game.js          # Core game loop, AI vision, castle canvas renderer, save/audio/UI logic
└── README.md        # Complete project documentation
```
