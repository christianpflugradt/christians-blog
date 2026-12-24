import { getCollection, type CollectionEntry } from 'astro:content'
import taxonomy from '../data/taxonomy.json' with { type: 'json' }

export const categories = taxonomy.categories

export type Post = CollectionEntry<'posts'>
export type Page = CollectionEntry<'pages'>

export const postPath = (post: Post) => `/${post.data.category}/${post.id}/`
export const pagePath = (page: Page) =>
  `/${page.data.parent ? `${page.data.parent}/` : ''}${page.id}/`

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts')
  return posts.sort(
    (a, b) =>
      b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id),
  )
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('de-DE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })

const markup = /^([#>|`-]|\*\s|\d+\.|!\[|<)/u

export function teaser(body = '', max = 160): string | undefined {
  const paragraph = body
    .split(/\n\s*\n/u)
    .map((block) => block.trim())
    .find(
      (block) =>
        block && !markup.test(block) && !block.endsWith('](../README.md)'),
    )
  if (!paragraph) {
    return undefined
  }
  const text = paragraph
    .replace(/!\[[^\]]*\]\([^)]*\)/gu, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/gu, '$1')
    .replace(/\*+|`+/gu, '')
    .replace(/<[^>]+>/gu, '')
    .replace(/\s+/gu, ' ')
    .trim()
  return text.length <= max
    ? text
    : `${text.slice(0, max).replace(/\s+\S*$/u, '')}…`
}
