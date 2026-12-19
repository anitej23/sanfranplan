# SF Bay Area family trip, Dec 25 to Jan 3

Mobile-first itinerary web app with light and dark mode.

**Stack:** Vite, React, TypeScript, Tailwind CSS (class dark mode), shadcn/ui-style components (Radix), React Leaflet with OpenStreetMap and CARTO tiles, Lucide icons.

## Edit your trip
All trip content lives in `src/data/trip.ts`: days, stops, times, coordinates, transit legs, bookings, food, rain plan.
Hotel pins are placeholders at city centers. Replace the `SF_HOTEL` and `SJ_HOTEL` coordinates at the top of that file.
Stops with `type: "note"` have no map pin. Stops without a verified location use `approx: true`.

## Run locally
```
npm install
npm run dev
```

## Deploy
1. Push to the `main` branch. The workflow in `.github/workflows/pages.yml` builds and deploys the site.
2. One time only: repo Settings, Pages, Source: **GitHub Actions**.
3. Open the Actions tab and click the latest "Deploy to GitHub Pages" run. The live link is in the run summary and on the deploy job: https://anitej23.github.io/sanfranplan/
4. On each phone, open the link and use Share, Add to Home Screen.

Notes, saved stops, bookings and expenses are saved in each phone's browser, so they are not shared between people.

## Offline (later)
Add a service worker that caches the built files. Use Export in the app header to save a copy meanwhile.

The first version of this app is kept in `legacy/`.
