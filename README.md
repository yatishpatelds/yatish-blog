# yatish-blog

Personal site and blog. Markdown and YAML in, static HTML out, deployed to GitHub Pages.

## Run it

```sh
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python build.py --serve            # http://localhost:8000
.venv/bin/python build.py --serve --drafts   # with drafts as full pages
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
- `static/resume.pdf`: add this file and the Work page links to it; otherwise it offers a print version

## Deploy

In the GitHub repo, set **Settings → Pages → Source** to **GitHub Actions**. Every push to `main` then
builds and publishes. The build fails on broken internal links.

Fonts (Inter, Space Grotesk, JetBrains Mono) are self-hosted under the SIL Open Font License.
