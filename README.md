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
| TCC example curves and the fault-current slider on the AI tools page | `src/data/tcc.ts`, `src/scripts/tcc.ts` |
| Charge-lamp circuit: data, story code, styles | `src/data/circuit.ts`, `src/scripts/circuit/`, `src/styles/circuit.css` |
| Scroll stories of the other project pages: drawing per story, its camera and words, its moving parts | `src/components/story/draw/`, `src/data/story/`, `src/i18n/story/`, `src/scripts/story/<story>.ts` |
| Story engine, the drawing pinned beside the write-up, their styles | `src/scripts/story/engine.ts`, `src/scripts/story/pin.ts`, `src/styles/story.css` |
| Thai line breaks and the `{@keys}` focus marks (applied to every page at build time) | `src/middleware.ts` |

## Add a project

1. Add `src/content/projects/en/<slug>.md` and `src/content/projects/th/<slug>.md` with the same front matter fields as the others (`title`, `breaker`, `tag`, `context`, `summary`, `order`, optional `story`, `figures` and `inline`). `context` is one line, or a list of lines (role, place and dates).
2. `order` sets its place in the previous/next links; keep it in timeline order.
3. `story` names a scroll story (`circuit`, `event`, `plc`, `avr`, `ac`): the page opens with it, and the write-up gets the same drawing pinned beside it. To add a new story, copy the `event` files: the drawing in `src/components/story/draw/`, its view and camera in `src/data/story/`, its captions in `src/i18n/story/`, and register it in the `index.ts` files, `StoryFor.astro`, `scripts/story/hooks.ts` and the `story` list in `src/content.config.ts`. In the drawing, `data-d="a b"` draws a line between scroll steps a and b, `data-o` fades in, `data-x` fades out, and `data-k="keys"` names the parts the write-up can light.
4. In a write-up with a story, end a paragraph, list item, heading or table cell with `{@key key}` to light those parts of the pinned drawing while it is read (`{@all}`: the whole drawing). The mark itself is removed from the page. Every marked block holds the drawing for at least 64 px of scrolling (`HOLD` in `src/scripts/story/pin.ts`), the last ones too.
5. Without a story, `figures` lists drawings from `src/components/figures/` (`grid`, `errors`, `circuit`, `route`, `field`, `pins`, `sfc`, `tcc`, `bot`, `midi`, `wifi`). They sit together under the title. With `inline: true` the write-up is split at each `##` heading and drawing n sits beside section n (the AI tools page works this way).
6. To show it on the home timeline, link a resume line to the slug (`project:` in `src/i18n/resume.ts`) or add an entry in `src/i18n/timeline.ts`.
7. Photos: put them in `public/projects/<slug>/` and list them under `photos:` (`src`, `alt`, optional `caption`). Strip metadata first; the pre-commit check refuses images that still carry it.

Thai copy needs no manual line breaks: at build time each Thai run is kept on one line and long runs are cut into phrases before joining words (และ, ที่, สำหรับ …). A short word that leads into an English name (ด้วย PLC, บน ATmega328P) moves to the next line with it, numbers stay with their units, and a spaced dash ends a line rather than starting one. If a compound gets split at the end of a line, add it to `WHOLE` in `src/middleware.ts`; for a one-off break point, put `&#8203;` (Markdown) or `\u200b` (strings) where the line may break.

The project page and its sitemap entry are created from these files.

## Motion

Home page: an orange line runs down the timeline as you scroll and each entry's breaker closes when the line reaches it; drawings draw themselves in once. Project pages with a story open with it: the title on paper, the paper opens into the dark, the drawing builds one caption at a time as you scroll, then a light floods out of the drawing and leaves the result on paper. In the write-up below, the same drawing stays pinned beside the text (a strip under the header on narrow screens); the part being read lights up and the view moves to it, with current running along the lit wires. On the AI tools page the bot, MIDI and Wi‑Fi drawings keep moving while on screen. Without JavaScript, with reduced motion, or if the page script fails to start within 4 s, every page shows its finished state: line live, breakers closed, drawings complete, story captions in order; the pinned drawing still lights the part being read, without moving.

## Publish

Every push to `main` runs `.github/workflows/pages.yml`: type check, build, deploy to GitHub Pages. Set the custom domain `resume.chaiwatgo.com` in the repo's Settings > Pages; Actions deploys do not read `public/CNAME`, which is kept as a record.

## Privacy check

A pre-commit hook runs `tools/privacy-scan/scan.py --staged` (kept outside this repo) and blocks commits that contain private details, secrets or images with metadata.
