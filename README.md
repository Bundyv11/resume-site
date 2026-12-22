# resume.chaiwatgo.com

Portfolio and resume of Chaiwat Khongmueng, in English and Thai. Static site built with Astro and GSAP, published on GitHub Pages.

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
| Home page words, all scenes | `src/i18n/home.ts` |
| Resume | `src/i18n/resume.ts` |
| Menu, footer and other short strings | `src/i18n/ui.ts` |
| Email, LinkedIn, GitHub, domain | `src/site.ts` |
| Drawings and timing of the home story | `src/data/story.ts`, `src/data/circuit.ts` |
| Home story code, one file per scene | `src/scripts/home/` |

## Add a project

1. Add `src/content/projects/en/<slug>.md` and `src/content/projects/th/<slug>.md` with the same front matter fields as the others (`title`, `breaker`, `tag`, `context`, `summary`, `order`).
2. `order` sets its place on the project list and in the previous/next links.
3. Photos: put them in `public/projects/<slug>/` and list them under `photos:` (`src`, `alt`, optional `caption`). Strip metadata first; the pre-commit check refuses images that still carry it.

The project page, its breaker on the home page's single-line diagram and the sitemap entry are all created from these files.

## Motion

The home page and the charge-lamp page play a scroll story. Without JavaScript, with reduced motion, or if the story fails to start within 4 s, the same pages show every drawing in its final state as a normal page.

## Publish

Every push to `main` runs `.github/workflows/pages.yml`: type check, build, deploy to GitHub Pages. The custom domain is `public/CNAME`.

## Privacy check

A pre-commit hook runs `tools/privacy-scan/scan.py --staged` (kept outside this repo) and blocks commits that contain private details, secrets or images with metadata.
