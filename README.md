# Christians Blog

Source of [christians-blog.pflugradts.de](https://christians-blog.pflugradts.de/), a German-language blog about software development: architecture, methodologies, tools and programming languages.

## Reading the content

The articles are plain Markdown, so you can read them right here on GitHub without building anything:

- `src/content/posts/<slug>/index.md` is one article, with its images next to it. Category, tags and header image are in the front matter.
- `src/content/pages/<slug>/index.md` are the static pages (about, contact, imprint, privacy).

Or read the rendered blog at [christians-blog.pflugradts.de](https://christians-blog.pflugradts.de/), served by GitHub Pages.

## How it works

The Markdown files are the single source of truth. [Astro](https://astro.build/) turns them into a static site, and a GitHub Actions workflow publishes it to GitHub Pages on every push to `main`. The old WordPress URLs are kept (`/<category>/<slug>/`), so existing links keep working.

## Working on it

Requires Node.js (the version is pinned in `mise.toml`).

```bash
npm install
npm run dev
```

`npm run build` produces the static site in `dist/`.

## License

The articles and images are © Christian Pflugradt, all rights reserved. Please link to an article rather than copying it.
