# SF Bay Area family trip, Dec 25 to Jan 3

A single-page itinerary app. No build step, no dependencies. All content lives in the `DATA` object at the top of the script in `index.html`.

## Host on GitHub Pages
1. Create a repo and add these files at the repo root.
2. Repo Settings, Pages, deploy from the `main` branch, root folder.
3. Open `https://<your-user>.github.io/<repo>/` on each phone and use Share, Add to Home Screen.

## Edit
Change times, stops and bookings in `index.html`. Checkmarks are saved in each phone's browser, so they are not shared between people.

## Offline (later)
Add a `sw.js` service worker that caches `index.html` and `manifest.webmanifest`, then register it from `index.html`.
# sanfranplan
