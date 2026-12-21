# CES 2027 travel guide

[Open the itinerary](https://thshek0.github.io/ces-2027-trip/) · [Tour](https://thshek0.github.io/ces-2027-trip/#9) · [SFO options](https://thshek0.github.io/ces-2027-trip/#10)

GitHub Pages serves `main/docs` at the project URL. All repository history is public. Keep passenger information, booking references, receipts, credentials and private notes outside this repository.

## Maintenance

The bottom tabs use `#today`, numbered days, `#map` and `#quick`. The last tab collects favourites, flight cards and official links. Stars and manual ride inputs use browser storage under `ces-2027-trip:v1`. Keep each event ID stable across edits. Assign new IDs to new stops and never reuse retired IDs. Illustrations live in `docs/art.js`. Map and ride links open external services. Travel times are manual inputs. No accounts, location collection or automatic ride requests.

1. Edit dates, activities, source links and the revision date in `docs/itinerary.js`. Times use local 24-hour notation. PT is the default for January 2027. Set zone to HKT for Hong Kong. Keep unconfirmed choices labelled. Recheck travel details with the provider.
2. Change the header and footer in `docs/index.html`, presentation in `docs/style.css`, or timeline rendering and sharing in `docs/app.js`. Keep relative URLs and day hashes stable. If adding a static file, include it in the cache list in `docs/sw.js`.
3. Run `node check.mjs --update` then `node check.mjs` with Node 20+. This refreshes the offline revision and checks the itinerary structure, link formats and deployment file list.
4. Preview with `python -m http.server 8080 --bind 127.0.0.1 --directory docs`. Check narrow and wide views, direct links, Hong Kong date changes and offline reload after the saved indicator appears.
5. Review the staged diff and push to main. Verify the live site in a fresh session and reopen an installed copy online. For rollback, revert the relevant commit, rerun checks and push the revert.

No build or third-party runtime dependencies. The service worker caches one complete release. Online visits check for a newer worker and refresh when it takes control. External maps, availability and booking pages require internet access.
