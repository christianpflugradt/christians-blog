// The Markdown files link to each other by relative file path, so they can be read on GitHub.
// This plugin turns those links into the URLs of the built site:
//   posts/<slug>/index.md -> /<category>/<slug>/    pages/<slug>/index.md -> /<slug>/
//   categories/<slug>.md  -> /category/<slug>/
//   posts/README.md       -> /
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const content = fileURLToPath(new URL('../src/content/', import.meta.url))

const postCategories = new Map(
  readdirSync(path.join(content, 'posts'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name }) => [
      name,
      /^category: "(.+)"$/mu.exec(
        readFileSync(path.join(content, 'posts', name, 'index.md'), 'utf8'),
      )[1],
    ]),
)

function siteUrl(contentPath, link, sourceFile) {
  const fail = () => {
    throw new Error(
      `Markdown link ${link} in ${sourceFile} has no target on the site`,
    )
  }
  if (contentPath === 'posts/README.md') {
    return '/'
  }
  const post = /^posts\/([^/]+)\/index\.md$/u.exec(contentPath)
  if (post) {
    return postCategories.has(post[1])
      ? `/${postCategories.get(post[1])}/${post[1]}/`
      : fail()
  }
  const page = /^pages\/([^/]+)\/index\.md$/u.exec(contentPath)
  if (page) {
    return `/${page[1]}/`
  }
  const category = /^categories\/([^/]+)\.md$/u.exec(contentPath)
  if (category) {
    return `/category/${category[1]}/`
  }
  return fail()
}

function rewrite(url, sourceFile) {
  if (/^[a-z][a-z0-9+.-]*:|^[/#]/iu.test(url)) {
    return url
  }
  const [file, hash] = url.split(/(?=#)/u)
  if (!file.endsWith('.md')) {
    return url
  }
  const target = path.resolve(path.dirname(sourceFile), file)
  if (!existsSync(target)) {
    throw new Error(
      `Markdown link ${url} in ${sourceFile} points to a missing file`,
    )
  }
  return (
    siteUrl(
      path.relative(content, target).split(path.sep).join('/'),
      url,
      sourceFile,
    ) + (hash ?? '')
  )
}

export const markdownLinks = {
  name: 'markdown-links',
  link(node, context) {
    const url = rewrite(node.url, fileURLToPath(context.fileURL))
    if (url !== node.url) {
      context.setField(node, 'url', url)
    }
  },
  definition(node, context) {
    const url = rewrite(node.url, fileURLToPath(context.fileURL))
    if (url !== node.url) {
      context.setField(node, 'url', url)
    }
  },
}
