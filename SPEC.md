# CES 2027 Field Guide — Specification (`SPEC.md`)

Single source of truth for the public PWA (`docs/`, served via GitHub Pages at `https://thshek0.github.io/ces-2027-trip/`). Enforced by `node check.mjs`.

## 1. Audience & Purpose
- **Primary user**: HKQAI AI Scientist attending CES 2027 (Jan 6–8, optional quiet wrap-up Jan 9) for:
  1. **HKQAI lab automation** (wet-lab manipulation, glassware perception, tactile hands, force-controlled arms).
  2. **Hestia kitchen embodied AI spin-off** (home/kitchen robots, consumer appliances, VC/OEM partners).
  3. **CES 2028 solo booth scouting** (Eureka Park 10×10 booths, CTA pricing, safety enclosures, offline demos).
- **Secondary viewer**: Colleague/approver opening `#ces` to review highlights, star booths of interest, and click **Copy Starred** to share selections back.

## 2. Core Non-Negotiables
- **Zero private data in repo**: Never commit booking refs, passenger names, confirmation numbers, receipts, or credentials.
- **Zero hallucination**: Every numeric booth must match CTA's official CES 2027 Exhibitor List; every fixed session time must match official `ces.tech/schedule/` or Luma event metadata; unannounced demos must never be stated as guaranteed.
- **No over-engineering**: Zero build tools or external runtime libraries; plain HTML/CSS/JS offline-first PWA cached via `docs/sw.js`.
- **Stable IDs & routes**: Never break `#5`–`#12`, `#ces`, `#map`, `#info`, or existing `localStorage` keys (`ces-2027-trip:v1` `stars`, `rides`, `enrolled`).
- **Map language**: `docs/atlas.js` stays English-only (no CJK). Schedule `points` start with imperative action verbs.

## 3. Booth Tier Rubric, Stack Taxonomy & Dwell-Time Budgets
Total floor hours across Wed–Fri = **26h** (`8h + 9h + 9h`) → **~15.5 net booth hours** after talks, lunches, and transit:
- **Tier 1 · Must-See (`11` booths, `~25–35 min` each)**: Direct HKQAI wet-lab or Hestia kitchen/arm match, or flagship CES 2028 booth study. Photo card + `stack` badge + zh takeaway + action bullets + official HTTPS URL.
- **Tier 2 · Worth a Look (`14` booths, `~10–15 min` each)**: Strong end-effector/tactile hand, perception/compute, or adjacent robot benchmark. Photo card + `stack` badge + zh takeaway + bullets + official HTTPS URL.
- **Tier 3 · Directory (`21` booths, `~5 min` walk-by)**: Adjacent humanoids, mobility, mega-brands, or Eureka Park scouting. Compact hall-grouped row + `stack` badge + zh 1-liner + official HTTPS URL.
- **2-Axis Classification (every booth)**:
  - **Stack Layer (`stack`, 1 of 6)**: `Humanoid`, `Arm / Cell`, `Hand / Tactile`, `Model / Data`, `Compute / Sensor`, `Appliance / AMR`.
  - **Focus (`tags`)**: `Lab`, `Kitchen`, `2028 Booth` (domain relevance only—no mixing with stack layer).

## 4. Feasibility & Transit Rules (Enforced by `check.mjs`)
- **Inter-hall transit minimums (including CES crowds/queues)**:
  - `LVCC South Hall 3 ↔ Fontainebleau L4`: **25–35 min** (never claim 12 min).
  - `LVCC North Hall ↔ LVCC West Hall (W232)`: **15–25 min** (11 min walk + seating buffer).
  - `LVCC South Hall 3 ↔ LVCC Central Hall`: **15 min**.
  - `Venetian Expo ↔ LVCC West/North`: **20–25 min** (Tech Express or Uber + queue).
- **Primary calendar blocks**: No overlapping `primary` blocks on the same day (`startMin < endMin`, sorted chronologically, `next.startMin >= prev.endMin`).
- **Evening side events**: Maximum **1 primary** event per evening window; additional overlapping Luma events are explicitly marked **`Backup`** (approval insurance, not double-booked attendance).

## 5. `CES Picks` (`#ces`) Views
1. **`⭐ Booths`** *(default landing tab)*: Tier switcher (`Tier 1 (11)`, `Tier 2 (14)`, `Tier 3 (21)`), focus & `Stack` filters, inline `📍 Hall · Level · #Booth` badge, official `exhibitors.ces.tech` exact-booth **`Floor Map ↗`** link + offline **`Indoor →`** jump, Hall grouping, star toggle, `Copy Starred (N)`.
2. **`🗺️ Floor`**: Offline interactive indoor hall aisle map covering all 46 booths across all 5 halls (aligned with real CES hall orientation & entrances), Tier/Star filters, pinned booth detail drawer, and direct official `exhibitors.ces.tech` booth & hall floorplan links (also reachable via `#ces-floor-<hall>` from `Explore` hall rosters).
3. **`📅 Calendar`**: Visual 3-day (`Wed 6`, `Thu 7`, `Fri 8`) hourly time-block schedule (`08:00–23:00`) showing Hall blocks, fixed talks, transit buffers, and evening Primary + Backup options.
4. **`⏰ Events`**: Time-sensitive talks, launches, and mixers tagged `Primary` vs `Backup` with direct `ces.tech` / Luma links.
5. **`✅ Enroll`**: Interactive pre-trip RSVP & prep checklist saved locally (`enrolled` in `localStorage`) with deadlines and direct RSVP links.
6. **`🏗️ 2028 Prep`**: Compact CES 2028 solo-booth checklist & extra non-booth stops.

