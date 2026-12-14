# yatish-blog

Personal site and blog. Next.js, with posts in Markdown, exported as static files to GitHub Pages.

## Run it

Needs Node 22 or newer ([nodejs.org](https://nodejs.org)).

```sh
npm install
npm run dev          # http://localhost:3000
npm run dev:drafts   # with drafts as full pages
npm run build        # static site in out/
```

## Write a post

Add `content/posts/<slug>.md`; the file name becomes the URL.

```yaml
---
title: My post
dek: One-sentence summary.
topic: Data Engineering   # or Machine Learning, Optimisation, GenAI, MLOps
date: 2026-12-13          # required unless draft
draft: true               # remove to publish
tags: [kafka]
cover: {theme: ink, code: "a → b"}   # ink, blue or green
---
```

While `show_upcoming` is on, draft titles are listed publicly under "In the works".

## Other edits

- `content/site.yaml`: URL, contact details, newsletter endpoint
- `content/work.yaml`: projects, jobs, skills, home-page stats
- `public/resume.pdf`: add this file and the Work page links to it; otherwise it offers a print version

## Deploy

**Vercel** serves https://yatishpatel.com and publishes every push to `main`. The domain is set in `vercel.json`.

**GitHub Pages** (optional second copy):
In the GitHub repo, set **Settings → Pages → Source** to **GitHub Actions**. Every push to `main` then
type-checks, builds and publishes.

Fonts (Inter, Space Grotesk, JetBrains Mono) are self-hosted under the SIL Open Font License.
