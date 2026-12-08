# IEEE Computer Society Kerala Chapter — React Frontend

React + Vite frontend for the IEEE Computer Society Kerala Chapter website. Content is authored in Sanity Studio and fetched from the Sanity Content Lake at runtime.

## Architecture

- **Sanity is the only content source.** There is no bundled fallback content and no localStorage override.
- `src/lib/sanity/` owns everything Sanity-specific:
  - `config.js` — reads `VITE_` environment variables.
  - `client.js` — creates the read-only client.
  - `queries.js` — GROQ queries for each section.
  - `images.js` — converts Sanity image references to URLs.
  - `fetchSiteContent.js` — fetches and normalises the whole page.
- `src/hooks/useSiteContent.js` is the single entry point used by the app. It returns `{ data, status, source }`, where `status` is `loading`, `ready` or `error`.
- Components receive normalised data as props. They do not import the Sanity client and do not generate image URLs themselves.
- If Sanity is unconfigured, unreachable or times out, `status` becomes `error` and the data-driven sections render empty. The page does not substitute placeholder content.

### Content sections

`settings`, `hero`, `storyChapters`, `pillars`, `stats`, `events`, `teamMembers`, `galleryItems`.

All image fields are converted to plain URL strings in `fetchSiteContent.js` before they reach a component.

## Setup

```bash
npm install
```

Copy `.env.example` to `.env` and fill in the project details:

```bash
VITE_SANITY_PROJECT_ID=your_project_id
VITE_SANITY_DATASET=production
VITE_SANITY_API_VERSION=2024-01-01
VITE_SANITY_TIMEOUT_MS=8000
```

The frontend only needs a public dataset. Never put a Sanity write token in a `VITE_` variable.

### CORS origin

Add the frontend origin to the project's CORS origins in [sanity.io/manage](https://www.sanity.io/manage) under **API → CORS origins**. The dev server origin (`http://localhost:5173`) and the production origin both need to be listed. `npm run preview` serves on `http://localhost:4173` by default, so add that origin too when testing the production bundle locally. Without this, the browser blocks the query, `status` becomes `error`, and the content sections stay empty.

## Scripts

```bash
npm run dev       # Vite dev server, http://localhost:5173
npm run build     # production build, output in dist/
npm run preview   # serve the production build locally
```

## Project layout

```text
src/
  components/        presentational sections (props only)
  hooks/
    useSiteContent.js  fetch state for the whole page
    useTheme.js        light/dark theme
  lib/sanity/        Sanity client, queries, images, normalisation
  App.jsx            wires the hook to the sections
  index.css          global styles and theme
```

## Notes

- The theme toggle stores only the visitor's colour preference in localStorage.
- `data-content-status` and `data-content-source` are set on `.site-wrapper` for debugging.
- Studio setup, content authoring and seeding are documented in `../sanity-studio/README.md`.
