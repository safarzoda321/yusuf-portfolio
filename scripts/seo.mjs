import { readFile, writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'
const env = loadEnv('production', process.cwd(), '')
const raw = env.VITE_SITE_URL
let html = await readFile('dist/index.html', 'utf8')
if (raw) {
  const url = new URL(raw)
  if (url.protocol !== 'https:' && url.hostname !== 'localhost') throw new Error('VITE_SITE_URL must be an HTTPS URL')
  url.search = ''; url.hash = ''; url.pathname = url.pathname.replace(/\/?$/, '/')
  const canonical = url.href
  const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
  const tags = [
    `<link rel="canonical" href="${escape(canonical)}" />`,
    `<meta property="og:url" content="${escape(canonical)}" />`,
    `<meta property="og:image" content="${escape(new URL('og-image.png', canonical).href)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Yusuf Safarzoda — Junior Python Backend Developer" />`,
    `<meta name="twitter:image" content="${escape(new URL('og-image.png', canonical).href)}" />`,
  ].join('\n    ')
  html = html.replace('</head>', `    ${tags}\n  </head>`)
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escape(canonical)}</loc></url></urlset>\n`)
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', canonical).href}\n`)
  console.log('SEO: canonical, social image, sitemap and robots configured.')
} else {
  await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n')
  console.log('SEO: set VITE_SITE_URL before publishing to add canonical, social image and sitemap.')
}
await writeFile('dist/index.html', html)
