# IEEE Computer Society Kerala Chapter — Sanity Studio

Sanity Studio for the IEEE Computer Society Kerala Chapter website. Editors manage site settings, the hero section, legacy story chapters, pillars, statistics, events, team members and gallery images here.

## Requirements

- Node.js 20 or newer
- A Sanity project with the `production` dataset (or another dataset of your choice)
- React 19.3 and `styled-components` 6.5 are installed through `package.json`

`@sanity/vision` and `sanity` are both pinned to `6.18.0` so the Studio stays on a compatible pair. `sanity@6.28.0` currently asks for an unpublished `@portabletext/editor@^8.3.0`, so it cannot be installed cleanly.

## Setup

```bash
npm install
```

Copy `.env.example` to `.env`:

```bash
SANITY_STUDIO_PROJECT_ID=your_project_id
SANITY_STUDIO_DATASET=production
SANITY_STUDIO_API_VERSION=2024-01-01
SANITY_API_TOKEN=
```

- `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET` are read by both `sanity.config.js` and `sanity.cli.ts`.
- `SANITY_API_TOKEN` is only needed for `npm run seed`. Use a write token from [sanity.io/manage](https://www.sanity.io/manage) and never commit it.
- `sanity.cli.ts` is the only CLI config file; there is no `sanity.cli.cjs`.

If you do not have a project yet, run `npx sanity init` or create one at [sanity.io/manage](https://www.sanity.io/manage).

## Scripts

```bash
npm run dev       # Studio at http://localhost:3333
npm run build     # production Studio bundle
npm run deploy    # deploy the Studio to sanity.studio
npm run seed      # create the singleton siteSettings and hero documents
```

## Content structure

| Document | Purpose |
| --- | --- |
| `siteSettings` | Site title, chapter name, meta description, logos, membership URL, social links |
| `hero` | Badge, headline, subtitle, CTAs, marquee keywords |
| `homeStatistics` | Home page statistics (student branches, members, programs conducted, team members) |
| `ongoingEvent` | Home page ongoing events |
| `storyChapter` | Ordered legacy milestones with image and alt text |
| `pillar` | "What We Do" cards |
| `stat` | Animated counters |
| `event` | Events |
| `teamMember` | Professional Execom, student leadership and GSAC members |
| `galleryItem` | Filterable gallery photos |

`siteSettings` and `hero` are fixed singleton document IDs (`siteSettings`, `hero`), which is why the Studio desk shows them as single entries.

## Seeding

The seed script creates only `siteSettings` and `hero` with clearly marked placeholder text. It intentionally does not create fake people, events or gallery items. Real content should be added in the Studio.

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

Behaviour:

- Requires `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET`; it does not guess a dataset.
- Uses stable IDs (`siteSettings`, `hero`).
- Uses `createIfNotExists` by default, so existing documents are not overwritten.
- `npm run seed -- --overwrite` switches to `createOrReplace`.
- Image fields are not seeded because they need uploaded assets.

## Frontend connection

The React app reads the same project and dataset through `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET` in `../frontend/.env`. The frontend is read-only; the write token stays in this Studio project's environment.

Add the frontend origins (`http://localhost:5173` and the production domain) to **API → CORS origins** in [sanity.io/manage](https://www.sanity.io/manage). Otherwise the browser blocks the frontend's Content Lake queries.
