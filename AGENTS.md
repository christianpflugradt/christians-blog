# Repository instructions

Personal German-language blog, published as a static Astro site on GitHub Pages. The articles are finished; the repository is maintained, not extended.

## Content

- The articles in `src/content/posts` and the pages in `src/content/pages` are the author's own writing. Never rewrite, paraphrase or add prose to them; change only what the user asks for, such as a typo, a broken link or a broken image.
- Keep each article's images next to its `index.md` and reference them relatively.
- Link articles and pages to each other by the relative path of the Markdown file (`../other-slug/index.md`), never by site URL, so that the links also work on GitHub. `plugins/markdown-links.mjs` turns them into site URLs and fails the build for a missing target.
- Keep the URL scheme `/<category>/<slug>/` for posts and `/<slug>/` for pages, so that existing external links keep working.
- Exception to the workspace rules: the README is written in German, like the articles and pages.
- Imprint, privacy and contact pages are legal texts. Change them only on explicit request and keep the privacy page in line with what the site actually does.

## Site

- No cookies and no third-party requests: no external fonts, scripts, embeds or analytics. The theme choice is stored only after the user clicks the toggle.
- Keep the dependencies few. Renovate maintains their updates.
