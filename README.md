# The Successor

This repository contains a complete long-form fiction project, **The Successor**, and a static vanilla JavaScript reading website for the finished manuscript.

## Manuscript

- Full assembled manuscript: `manuscript/full_book.md`
- Individual chapter files: `manuscript/01_chapter_01.md` through `manuscript/34_chapter_34.md`
- Title page: `manuscript/00_title_page.md`

Final source manuscript count: **50,004 words**.

Estimated print pages at 250 words per page: **200.0 pages**.

## Reading Website

Open this file directly in a browser:

`site/index.html`

No build step, server, framework, or dependency install is required. The site uses:

- `site/index.html` as the reader shell
- `site/style.css` for layout and visual design
- `site/script.js` for navigation, progress, theme, and rendering
- `site/book-data.js` for structured book content loaded from the manuscript

## Vercel Deployment

This repository is ready to deploy as a static Vercel project. The `vercel.json` file rewrites the deployment root `/` to `site/index.html` and maps the reader assets to the files in `site/`.

No build command is required.

## Repository Structure

- `AGENTS.md` - project instructions and constraints
- `PLAN.md` - execution plan and restart state
- `continuity/` - story bible, continuity trackers, narrator rules, and quality audit
- `manuscript/` - title page, chapter files, and assembled manuscript
- `site/` - static reading website

## Notes

The manuscript prose was drafted chapter by chapter. Scripts or shell commands were used only for word counting, assembly, static data conversion, and validation.
