# Alur Kerja: Analisis Pasar Game Steam 2021-2026

Static website showing the Orange 3 workflow in `alur_kerja.ows` (Steam market analysis for indie developers, 2021 to 2026). The page draws an interactive map of all 40 widgets and 40 links from the workflow file, with a detail panel per widget, stage filters (Preprocessing, P1 to P4), search, and zoom. Six pastel stage blocks from `figma.design.md` explain each part of the pipeline.

Open `index.html` directly in a browser. No build step and no network requests are needed. The identical source file `alur_kerja.ows` is included so the download buttons work from a local clone.

## Built with antislop DURING

This site was built in a single OpenCode session (`ses_da52471e2ffewyRhrgvpg8Lvol`, model muse-ember-1.1-free) with the antislop skill family active in DURING mode: core, UI, copywriting, human, layoutmobile, and code comments. Direction came from the supplied `figma.design.md`. Design decisions, rule conflicts, and their resolutions are recorded in `DECISIONS.md`.

Verification evidence from that session:

- Widget data compared programmatically against `alur_kerja.ows`: 40 nodes, 40 links, no missing or extra links, download copy byte-identical to the source.
- Headless Chrome click-through with an empty console: canvas node selection, stage filter, search empty state, zoom controls, stage chips with focus movement, anchor resolution, keyboard focus. No horizontal overflow at 1280px or 375px.
- Contrast computed with the antislop-human checker: black on lime 16.91:1, lilac 10.89:1, cream 17.82:1, mint 15.66:1, pink 15.04:1, white on navy 16.14:1, black on magenta 6.29:1.
- The `.ows` file stores widget settings, not plot outputs. The page therefore shows how the workflow computes its answers and invents no result numbers.

## Seven attempts at the same task

The same prompt was given to seven models in forked OpenCode sessions on 2026-12-09. Folders and sessions were matched through `opencode.db`. Static audit of each folder at the time of writing:

| Folder | Model | Session | What stands out | Gap |
| --- | --- | --- | --- | --- |
| alur-kerja | muse-ember-1.1-free | ses_da52471e2ffewyRhrgvpg8Lvol | Live-verified map with search, stage filter, zoom, preselected File widget, computed contrast evidence | No dialog component, detail lives in a side panel |
| alur-kerja2 | subq-savant-1.4 | ses_da510fd8affe3AWmq0J5nuu5SM | Reproducible extraction script to `data/ows.json` plus its own CDP click-through verifier with 40 checks | Loads data with fetch, so it needs a local server |
| alur-kerja3 | iceman-free | ses_da50f508effepJAJu42cfwoJiO | Smallest complete build, three files | No search, no zoom, no design notes |
| alur-kerja4 | hy4-flash-free | ses_da50e9e27ffeiHTJYTz65nIkLL | Original Orange canvas positions, native dialog detail, separate mobile list, written Delivery Gate | No search |
| alur-kerja5 | seaglass-alpha-free | ses_da50e40aeffeJ5EIRsCQXj6Xyi | Layered topology layout with original coordinates preserved in lists, extensive design notes | Heaviest data file, no stage filter buttons found |
| alur-kerja6 | flint-40b-free | ses_da50d7d0effeFFp1KqNM8QNe60 | Complete readable page with stage sections | No search, no zoom, no design notes |
| alur-kerja7 | deepseek-v4.1-flash-free | ses_da50d2e28ffeILjRX5zECKiJ68 | Only attempt that recomputed the pipeline from the CSV: clean counts, per-year and per-genre medians, Spearman matrix, Lorenz data, top hits | No website in the folder, only data and computation scripts |

The recurring practice across all seven: antislop DURING, Figma tokens as direction, data extracted from the `.ows` instead of invented, and no fabricated result numbers in the workflow pages. The deepest data work (alur-kerja7) and the most complete interaction work (alur-kerja4) came from different sessions, which is why this repository keeps the verified build and documents the rest.
