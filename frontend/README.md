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
- If Sanity is unconfigured, unreachable or times out, `status` becomes `error` and visitors see a "could not load" page with a retry button. The page does not substitute placeholder content.

### Content sections

`settings`, `hero`, `homeStatistics`, `ongoingEvents`, `storyChapters`, `pillars`, `stats`, `events`, `teamMembers`, `galleryItems`.

| Section | Shown in |
| --- | --- |
| `settings` | `Navbar`, `Footer`, `CommunityCta`, `AboutPage`, `ConnectPage`, page title and description |
| `hero` | `Hero`, `MarqueeStrip` |
| `homeStatistics` | `Stats` (inside `Hero`) |
| `ongoingEvents` | `Hero`, `OngoingEvents` (home and `/ongoing`) |
| `storyChapters` | `AboutPage` photo carousel |
| `pillars` | `Pillars` |
| `events` | `EventsPage`, `EventDetailPage` |
| `teamMembers` | `TeamPoster`, `TeamPage`, "Our Legacy" photos in `AboutPage` |
| `galleryItems` | `GalleryRail`, `GallerySection`, and the photos in page headers and home sections |
| `stats` | fetched, not displayed |

List items use the document `_id` as their React key, and posters use their array `_key`. Fixed page photos are picked by gallery `_id` (for example `gal-07` in the hero); if that document is deleted, another gallery photo is used.

Text with no Sanity field (support, awards, teams, legacy, contact details, related links) lives in `src/lib/site.js`.

### Pages

`/`, `/about`, `/events`, `/events/<event _id>`, `/ongoing`, `/gallery`, `/team`, `/connect`. The rewrites in `vercel.json` make these work when opened directly.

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
  components/          pages and sections (props only); ui.jsx holds the shared pieces
  hooks/
    useSiteContent.js  fetch state for the whole page
  lib/
    sanity/            Sanity client, queries, images, normalisation
    site.js            fixed text and links
    router.jsx         page addresses and links
    scroll.js          smooth scrolling and scroll-driven motion
    media.js           image sizes, logo, gallery photo lookup
    people.js          team grouping
    poster.js          team poster layout; finds each head in the photo
  App.jsx              wires the hook to the pages
  index.css            global styles
```

## Notes

- The team poster reads photo pixels to find each face. This needs the same CORS origin as the content query, and works best with cut-out PNG portraits.
- `data-content-status` and `data-content-source` are set on `.site-wrapper` for debugging.
- Studio setup, content authoring and seeding are documented in `../sanity-studio/README.md`.
