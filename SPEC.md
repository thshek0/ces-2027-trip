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
- **T0 · Top Priority (`1` booth, sole non-negotiable team hit)**: Pinned directly above Tier 1 on `#ces` landing (`#40708 WIRobotics` full tendon-driven ALLEX-02). Photo card + `stack` badge + zh takeaway + `See:/Diff:/Ask:` bullets + official HTTPS URL.
- **Tier 1 · Must-See (`13` booths, `~25–35 min` each)**: Team purchasing evals (`#12123 Sharpa`, `#12931 PaXini`) + direct HKQAI wet-lab, Hestia kitchen/arm, and 2028 booth anchors. Photo card + `stack` badge + zh takeaway + `See:/Diff:/Ask:` bullets + official HTTPS URL.
- **Tier 2 · Worth a Look (`19` booths, `~10–15 min` each)**: Major tactile hands, arms, models, and humanoids (`PNDbotics`, `Daimon HKUST`, `XELA`, `Linkerbot`, `AgileX`, `RobotEra`, `Dexmal`, `LimX`, etc.). Photo card + `stack` badge + zh takeaway + `See:/Diff:/Ask:` bullets + official HTTPS URL.
- **Tier 3 · Full Directory (`141` booths, `~5 min` walk-by)**: Comprehensive exhibitor sweep across all verified humanoids, embodied AI, dexterous hands, finger micro-actuators (`#41364 Vaxor-motor`), multi-robot orchestration (`#62817 CREAMBOT`), cobots, QDD/harmonic/roller-screw drives, haptic teleop, sensors, and wearable exoskeletons (`174` total verified show-floor booths). Compact hall-grouped row + `stack` badge + zh 1-liner + official HTTPS URL.
- **2-Axis Classification (every booth)**:
  - **Stack Layer (`stack`, 1 of 7)**: `Humanoid`, `Arm / Cell`, `Hand / Tactile`, `Exoskeleton`, `Model / Data`, `Compute / Sensor`, `Appliance / AMR`.
  - **Focus (`tags`)**: `Lab`, `Kitchen`, `Exo`, `2028 Booth` (domain relevance only—no mixing with stack layer).

## 4. Feasibility & Transit Rules (Enforced by `check.mjs`)
- **Inter-hall transit minimums (including CES crowds/queues)**:
  - `LVCC South Hall 3 ↔ Fontainebleau L4`: **25–35 min** (never claim 12 min; Wed 11:10 NVIDIA panel demoted to `Backup` so South Hall 3 stays unhurried).
  - `LVCC North Hall ↔ LVCC West Hall (W232)`: **15–25 min** (11 min walk + seating buffer).
  - `LVCC South Hall 3 ↔ LVCC Central Hall`: **15 min**.
  - `Venetian Expo ↔ LVCC West/North`: **20–25 min** (Tech Express or Uber + queue).
- **Primary calendar blocks**: No overlapping `primary` blocks on the same day (`startMin < endMin`, sorted chronologically, `next.startMin >= prev.endMin`).
- **Evening side events**: Maximum **1 primary** event per evening window; additional overlapping Luma events are explicitly marked **`Backup`** (approval insurance, not double-booked attendance).

## 5. `CES Picks` (`#ces`) Views & Offline Study Guide
- **Offline Hardware Study PDF (`docs/study-guide.pdf`)**: 8-page visual crash-course PDF (actuators, harmonic/cycloidal/planetary/roller-screw/tendon drives, ISO 13849/13482 safety, tactile/depth/ToF sensors & 3-day cheat sheet) cached in `sw.js` and linked 1-tap (`📘 Study PDF ↗`) in the `#ces` header.
1. **`⭐ Booths`** *(default landing tab)*: 4-tier switcher (`🔥 T0 (1)`, `Tier 1 (13)`, `Tier 2 (19)`, `Tier 3 (141)` with sole T0 `#40708 WIRobotics` pinned above Tier 1 on landing), live search box across all `174` booths, focus & `Stack` filters, inline `📍 Hall · Level · #Booth` badge, official `exhibitors.ces.tech` exact-booth **`Floor Map ↗`** link + offline **`Indoor →`** jump, Hall grouping, star toggle, `Copy Starred (N)`.
2. **`🏷️ Picker`** (`#ces-picker`): Visual logo-grid triage picker across 8 domains with persisted `Must / Maybe / Skip` status and hall-sorted route view.
3. **`🗺️ Floor`**: Offline interactive indoor hall aisle map covering all `174` booths across all 5 halls (aligned with real CES hall orientation & entrances), `T0–T2` & Star filters, pinned booth detail drawer, and direct official `exhibitors.ces.tech` booth & hall floorplan links (also reachable via `#ces-floor-<hall>` from `Explore` hall rosters).
4. **`📅 Calendar`**: Visual 3-day (`Wed 6`, `Thu 7`, `Fri 8`) hourly time-block schedule (`08:00–23:00`) aligned with the Core + Same-Aisle Pass-By battle plan.
5. **`⏰ Events`**: Time-sensitive talks, launches, and mixers tagged `Primary` vs `Backup` with direct `ces.tech` / Luma links.
6. **`✅ Enroll`**: Interactive pre-trip RSVP & prep checklist saved locally (`enrolled` in `localStorage`) with deadlines and direct RSVP links.
7. **`🏗️ 2028 Prep`**: Compact CES 2028 solo-booth checklist & extra non-booth stops.


