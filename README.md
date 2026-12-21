# CES 2027 travel guide

[Open the itinerary](https://thshek0.github.io/ces-2027-trip/) · [Tour](https://thshek0.github.io/ces-2027-trip/#9) · [SFO options](https://thshek0.github.io/ces-2027-trip/#10)

GitHub Pages serves `main/docs` at the project URL. All repository history is public. Keep passenger information, booking references, receipts, credentials and private notes outside this repository.

## Maintenance

Airport guides open offline via `#info-HKG`, `#info-LAX`, `#info-LAS` and `#info-SFO`. Check both the guides and day entries when a connection changes. The public site stores no travel documents. The walking and car estimates in `docs/times.js` come from routing.openstreetmap.de OSRM tables for public landmark coordinates, rounded up to minutes. Data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. These estimates exclude waits and live congestion. Transit times and frequencies are separate in `docs/atlas.js`.

Schedule opens the current trip day or a numbered hash. Explore uses `#map`. Info uses `#info` and accepts legacy `#quick` links. Stars use local storage under `ces-2027-trip:v1`. Keep event IDs stable and never reuse retired IDs. Illustrations live in `docs/art.js`. Map anchors, callouts and layer paths in `docs/atlas.js` use a 400 × 520 drawing grid. These simplified maps support orientation. Directions links open external services for routing. Ride cutoffs are planning suggestions, with no automatic ride requests or live traffic feeds.

1. Edit dates, activities, source links and the revision date in `docs/itinerary.js`. Times use local 24-hour notation. PT is the default for January 2027. Set zone to HKT for Hong Kong. Keep unconfirmed choices labelled. Recheck travel details with the provider.
2. Change the header and footer in `docs/index.html`, presentation in `docs/style.css`, or timeline rendering and sharing in `docs/app.js`. Keep relative URLs and day hashes stable. If adding a static file, include it in the cache list in `docs/sw.js`.
3. Run `node check.mjs --update` then `node check.mjs` with Node 20+. This refreshes the offline revision and checks the itinerary structure, link formats and deployment file list.
4. Preview with `python -m http.server 8080 --bind 127.0.0.1 --directory docs`. Check narrow and wide views, direct links, Hong Kong date changes and offline reload after the saved indicator appears.
5. Review the staged diff and push to main. Verify the live site in a fresh session and reopen an installed copy online. For rollback, revert the relevant commit, rerun checks and push the revert.

No build or third-party runtime dependencies. The service worker caches one complete release. Online visits check for a newer worker and refresh when it takes control. External maps, availability and booking pages require internet access.
