# Architecture

- Use the confirmed uploaded revamp as the presentation baseline; keep generated Cloud integration files untouched to preserve existing services.
- Keep venture content in the shared ventures data list so home cards, directory, details, contact preselection, footer and sitemap stay aligned.
- Preserve Vercel static prerendering with shared browser and renderer routes so deployed pages remain indexable.
- Serve fonts from public/fonts via fonts.css with a preload for the display face; no external font requests (CSP and speed).
- Design follows the user's Unvibe brief: no eyebrows, middot chips, gradients, decorative numbers, thick side borders or scroll-in fades; gold only on the main action and the framed highlight.
- The official square mark lives in public/ as real files (favicon.png, logo.png) because Vercel cannot serve Lovable-hosted assets.

- The sitemap generator reads venture slugs from src/data/ventures.tsx; omit lastmod without authoritative page-specific content timestamps.
- Portfolio entries and venture details use neutral editorial typography and shared PhotoCredit; do not invent imagery for ventures without photographs.
