import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'
import { categories, getPosts, pagePath, postPath } from '../lib/blog'

export const GET: APIRoute = async ({ site }) => {
  const entry = (path: string, updated?: Date) =>
    `  <url><loc>${new URL(path, site).href}</loc>${updated ? `<lastmod>${updated.toISOString().slice(0, 10)}</lastmod>` : ''}</url>`
  const entries = [
    entry('/'),
    ...categories.map((category) => entry(`/category/${category.slug}/`)),
    ...(await getPosts()).map((post) =>
      entry(postPath(post), post.data.updated),
    ),
    ...(await getCollection('pages')).map((page) =>
      entry(pagePath(page), page.data.updated),
    ),
  ]
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } })
}
