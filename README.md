# IEEE Computer Society Kerala Chapter

Monorepo for the IEEE Computer Society Kerala Chapter website.

| Folder | Purpose |
| --- | --- |
| `frontend/` | React + Vite public website. All content comes from Sanity. |
| `sanity-studio/` | Sanity Studio for authoring site settings, hero, stories, events, team and gallery content. |
| `site/` | Standalone static prototype. It is not imported by the React app, is not part of either build, and has no deployment configuration in this repository. |

## Content model

The frontend has **no bundled content and no fallback dataset**. It reads the Content Lake through `@sanity/client` and renders whatever the configured dataset returns. If Sanity is not configured or unreachable, the page shell loads but data-driven sections stay empty. Configure the frontend before expecting content.

## Frontend

```bash
cd frontend
npm install
cp .env.example .env    # Windows PowerShell: Copy-Item .env.example .env
npm run dev             # http://localhost:5173
npm run build           # production bundle in frontend/dist
npm run preview         # serve the production bundle locally
```

Required environment variables (see `frontend/.env.example`):

```bash
VITE_SANITY_PROJECT_ID=your_project_id
VITE_SANITY_DATASET=production
VITE_SANITY_API_VERSION=2024-01-01
VITE_SANITY_TIMEOUT_MS=8000
```

Never add a Sanity write token to the frontend or to a `VITE_` variable.

Add the frontend origins (`http://localhost:5173` and the production domain) to **API → CORS origins** in [sanity.io/manage](https://www.sanity.io/manage). Without that, the browser blocks the Content Lake request and data-driven sections stay empty.

Data flow:

1. `src/lib/sanity/` owns the client, GROQ queries, image URL handling and response normalisation.
2. `src/hooks/useSiteContent.js` exposes `{ data, status, source }`.
3. Components receive normalised data as props and never call Sanity directly.

## Sanity Studio

```bash
cd sanity-studio
npm install
cp .env.example .env    # Windows PowerShell: Copy-Item .env.example .env
npm run dev             # http://localhost:3333
npm run build
```

Environment variables:

```bash
SANITY_STUDIO_PROJECT_ID=your_project_id
SANITY_STUDIO_DATASET=production
SANITY_STUDIO_API_VERSION=2024-01-01
```

`sanity.config.js` and `sanity.cli.ts` both read these variables; there is no separate `sanity.cli.cjs`.

### Seeding

The optional seed command creates only the `siteSettings` and `hero` singleton documents. It deliberately does not create placeholder people, events or gallery items.

```bash
# PowerShell
$env:SANITY_STUDIO_PROJECT_ID="your_project_id"
$env:SANITY_STUDIO_DATASET="production"
$env:SANITY_API_TOKEN="your_write_token"
npm run seed
```

```bash
# macOS/Linux
SANITY_STUDIO_PROJECT_ID=your_project_id \
SANITY_STUDIO_DATASET=production \
SANITY_API_TOKEN=your_write_token \
npm run seed
```

By default existing documents are left untouched (`createIfNotExists`). Add `-- --overwrite` to replace them with the seed values. The write token is only read from `SANITY_API_TOKEN` and is never shipped to the browser.

## `site/` prototype

`site/` is a manually served static prototype (`python -m http.server 8123`). It is not referenced by the frontend or Studio build and there is no Pages/Netlify/Vercel configuration in this repository. Its `?v=` query strings are only relevant if it is hosted separately; they were left unchanged.
