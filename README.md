# resume.chaiwatgo.com

Portfolio and resume of Chaiwat Khongmueng, in English and Thai. Static site built with Astro, published on GitHub Pages. No front-end framework; the little motion there is uses plain CSS and TypeScript.

## Run it

```sh
npm ci
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npx astro check    # type check
```

Node version: see `.nvmrc`.

## Where things are

| What | Where |
|---|---|
| Project write-ups, one file per language | `src/content/projects/en/*.md`, `src/content/projects/th/*.md` |
| Resume, and the work / co-op / activities on the home timeline | `src/i18n/resume.ts` |
| Home timeline: groups, order, coursework and side-project entries | `src/i18n/timeline.ts` |
| Words inside and under the drawings | `src/i18n/figures.ts` |
| Charge-lamp page story words | `src/i18n/circuit.ts` |
| Menu, footer and other short strings | `src/i18n/ui.ts` |
| Email, LinkedIn, GitHub, domain | `src/site.ts` |
| The drawings, one file each (400 units wide, same line weights) | `src/components/figures/` |
| Timeline line and breakers; drawings drawing in | `src/scripts/timeline.ts`, `src/scripts/figures.ts` |
| Charge-lamp circuit: data, story code, styles | `src/data/circuit.ts`, `src/scripts/circuit/`, `src/styles/circuit.css` |

## Add a project

1. Add `src/content/projects/en/<slug>.md` and `src/content/projects/th/<slug>.md` with the same front matter fields as the others (`title`, `breaker`, `tag`, `context`, `summary`, `order`, optional `figure`).
2. `order` sets its place in the previous/next links; keep it in timeline order.
3. `figure` picks one of the drawings in `src/components/figures/` (`grid`, `errors`, `circuit`, `route`, `field`, `pins`, `sfc`, `tcc`).
4. To show it on the home timeline, link a resume line to the slug (`project:` in `src/i18n/resume.ts`) or add an entry in `src/i18n/timeline.ts`.
5. Photos: put them in `public/projects/<slug>/` and list them under `photos:` (`src`, `alt`, optional `caption`). Strip metadata first; the pre-commit check refuses images that still carry it.

The project page and its sitemap entry are created from these files.

## Motion

Home page: an orange line runs down the timeline as you scroll and each entry's breaker closes when the line reaches it; drawings draw themselves in once. Project pages: drawings draw in. The charge-lamp page plays the full circuit story. Without JavaScript, with reduced motion, or if the page script fails to start within 4 s, every page shows its finished state: line live, breakers closed, drawings complete.

## Publish

Every push to `main` runs `.github/workflows/pages.yml`: type check, build, deploy to GitHub Pages. The custom domain is `public/CNAME`.

## Privacy check

A pre-commit hook runs `tools/privacy-scan/scan.py --staged` (kept outside this repo) and blocks commits that contain private details, secrets or images with metadata.
