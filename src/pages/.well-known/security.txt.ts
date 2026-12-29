import type { APIRoute } from 'astro'

export const GET: APIRoute = ({ site }) => {
  const expires = new Date()
  expires.setUTCFullYear(expires.getUTCFullYear() + 1)
  const lines = [
    'Contact: mailto:security@pflugradts.de',
    `Expires: ${expires.toISOString()}`,
    'Preferred-Languages: de, en',
    `Canonical: ${new URL('/.well-known/security.txt', site).href}`,
  ]
  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
