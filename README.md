# SF Bay Area family trip, Dec 25 to Jan 3

A single-page itinerary app. No build step, no dependencies. All content lives in the `DATA` object at the top of the script in `index.html`.

## Deploy
1. Push to the `main` branch. The workflow in `.github/workflows/pages.yml` deploys the site.
2. One time only: repo Settings, Pages, Source: **GitHub Actions**.
3. Open the Actions tab and click the latest "Deploy to GitHub Pages" run. The live link is in the run summary and on the deploy job: https://anitej23.github.io/sanfranplan/
4. On each phone, open the link and use Share, Add to Home Screen.

## Edit
Change times, stops and bookings in `index.html`. Checkmarks are saved in each phone's browser, so they are not shared between people.

## Offline (later)
Add a `sw.js` service worker that caches `index.html` and `manifest.webmanifest`, then register it from `index.html`.
# sanfranplan
