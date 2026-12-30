# rcasseus.com

Portfolio site, built with [Astro](https://astro.build) and published on GitHub Pages.

## Run it locally

```sh
cp .env.example .env   # then put your contact email in .env
npm install
npm run assets         # first time only, if src/assets/images is empty
npm run dev
```

## Change things

| What | Where |
| --- | --- |
| Case studies | `src/content/work/*.mdx` (`**bold**` text becomes the teal highlight) |
| Home and About | `src/pages/index.astro`, `src/pages/about.astro` |
| Links and booking page | `src/data/site.ts` |
| Colors, type, spacing | `src/styles/global.css` |
| Images | `src/assets/images` (use the file name without its extension) |
| Resume | replace `public/files/rashan-casseus-resume.pdf` |
| Portfolio PDF | add `public/files/portfolio.pdf` and its links appear |
| Interactive demos | `src/embeds` |

## Publish

Every push to `main` publishes the site. One-time setup in the repo's settings:

1. **Pages > Source:** GitHub Actions
2. **Secrets and variables > Actions > Variables:** add `PUBLIC_CONTACT_EMAIL`

The first run copies the images and PDFs from Webflow and commits them here.
Keep the Webflow site until that run has succeeded.
