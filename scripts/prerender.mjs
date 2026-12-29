// Spouští se po `vite build`. Pro každou stránku a každý článek vytvoří
// vlastní HTML s hotovou hlavičkou (title, description, canonical, Open Graph,
// JSON-LD) a se statickým obsahem pro roboty, kteří nespouštějí JavaScript.
// Aplikace ten obsah po načtení nahradí. Na Vercelu je zapnuté cleanUrls,
// takže /agenti obslouží soubor agenti.html a /blog/x soubor blog/x.html.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { allPaths, faqs, metaFor, organization, PAGES, postIsoDate } from '../src/seo.js'
import { postPath, posts } from '../src/posts.js'
import { LOCATIONS, steps } from '../src/locations.js'
import { beforeSigning, dataLocation, founders, humanOversight, references } from '../src/content.js'

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const ld = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
// Markdownové odkazy [text](url) z článků převede na <a>, zbytek escapuje.
const inline = (text) => esc(text).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => `<a href="${href}">${label}</a>`)

function head(meta) {
  const routeLd = meta.jsonLd.length ? `\n    <script type="application/ld+json" id="route-ld">${JSON.stringify(meta.jsonLd.length === 1 ? meta.jsonLd[0] : meta.jsonLd).replace(/</g, '\\u003c')}</script>` : ''
  return `<title>${esc(meta.title)}</title>
    <meta name="description" content="${esc(meta.description)}" />
    <link rel="canonical" href="${meta.url}" />
    <meta property="og:type" content="${meta.type}" />
    <meta property="og:title" content="${esc(meta.title)}" />
    <meta property="og:description" content="${esc(meta.description)}" />
    <meta property="og:url" content="${meta.url}" />
    <meta name="twitter:title" content="${esc(meta.title)}" />
    <meta name="twitter:description" content="${esc(meta.description)}" />${routeLd}`
}

const navLinks = [['/', 'Domů'], ['/agenti', 'Agenti'], ['/jak-to-funguje', 'Bezpečnost'], ['/o-nas', 'O nás'], ['/blog', 'Blog'], ['/faq', 'FAQ'], ['/kontakt', 'Kontakt']]

function body(meta) {
  const parts = [`<a class="logo" href="/">Netwio</a>`, `<h1>${esc(meta.h1)}</h1>`]
  const post = posts.find((item) => postPath(item) === meta.path)
  if (post) {
    for (const block of post.body) {
      if (block.startsWith('## ')) parts.push(`<h2>${inline(block.slice(3))}</h2>`)
      else if (block.startsWith('> ')) parts.push(`<p>${inline(block.slice(2))}</p>`)
      else parts.push(`<p>${inline(block)}</p>`)
    }
  } else {
    parts.push(`<p>${esc(meta.lede)}</p>`)
    if (meta.path === '/') {
      parts.push(`<h2>Reference</h2><ul>${references.map(([name, href]) => `<li><a href="${esc(href)}" target="_blank" rel="noopener">${esc(name)}</a></li>`).join('')}</ul>`)
      parts.push(`<h2>${esc(beforeSigning.title)}</h2><ul>${beforeSigning.items.map(([term, text]) => `<li><b>${esc(term)}.</b> ${esc(text)}</li>`).join('')}</ul>`)
      parts.push(`<h2>${esc(dataLocation.title)}</h2><p>${esc(dataLocation.intro)}</p><ul>${dataLocation.items.map(([term, text]) => `<li><b>${esc(term)}.</b> ${esc(text)}</li>`).join('')}</ul>`)
      parts.push(`<p>${esc(humanOversight)}</p>`)
      parts.push(`<h2>${esc(founders.title)}</h2><ul>${founders.people.map(([name, role]) => `<li><b>${esc(name)}</b> – ${esc(role)}</li>`).join('')}</ul>`)
    }
    if (meta.path === '/jak-to-funguje') parts.push(`<p>${esc(humanOversight)}</p>`)
    if (meta.path === '/faq') for (const [q, a] of faqs) parts.push(`<h2>${esc(q)}</h2><p>${esc(a)}</p>`)
    const local = LOCATIONS[meta.path]
    if (local) {
      parts.push(`<p>${esc(local.lede)}</p>`)
      if (local.industry) parts.push(`<h2>${esc(local.industry.title)}</h2><p>${esc(local.industry.text)}</p>`)
      for (const [title, text] of local.why) parts.push(`<h3>${esc(title)}</h3><p>${esc(text)}</p>`)
      parts.push(`<h2>S čím firmy v regionu obvykle začínají</h2><p>${esc(local.sectorsIntro)}</p>`)
      for (const [title, text] of local.sectors) parts.push(`<h3>${esc(title)}</h3><p>${esc(text)}</p>`)
      parts.push(`<h2>Od první schůzky po provoz</h2><ol>${steps.map(([, title, text]) => `<li><b>${esc(title)}</b> — ${esc(text)}</li>`).join('')}</ol>`)
      for (const [q, a] of local.faqs) parts.push(`<h3>${esc(q)}</h3><p>${esc(a)}</p>`)
      parts.push(`<h3>Kde působíme</h3><p>${esc(local.area)}</p><p><a href="${local.other[0]}">AI agenti v ${esc(local.other[1])}</a> · <a href="/kontakt">Domluvit audit zdarma</a></p>`)
    }
    if (meta.path === '/blog') parts.push(`<ul>${posts.map((item) => `<li><a href="${postPath(item)}">${esc(item.title)}</a></li>`).join('')}</ul>`)
  }
  parts.push(`<nav>${navLinks.map(([href, label]) => `<a href="${href}">${label}</a>`).join(' ')}</nav>`)
  parts.push(`<p>Netwio · Adam Pospíšek, IČO 30365856, fyzická osoba zapsaná v živnostenském rejstříku</p>`)
  return `<div id="root"><div class="prerender">${parts.join('')}</div></div>`
}

function render(path) {
  const meta = metaFor(path)
  const html = template
    .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, head(meta))
    .replace('<!--org-ld-->', ld(organization))
    .replace('<div id="root"></div>', body(meta))
  if (html.includes('<!--seo-->') || !html.includes('class="prerender"')) throw new Error(`Šablona index.html nemá očekávané značky (${path})`)
  const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`
  mkdirSync(dirname(join(dist, file)), { recursive: true })
  writeFileSync(join(dist, file), html)
  return file
}

const files = allPaths().map(render)

// Sitemap ze stejných dat, ať nikdy nezastará vůči článkům.
const priority = { '/': '1.0', '/agenti': '0.9', '/jak-to-funguje': '0.8', '/kontakt': '0.7', '/faq': '0.6', '/o-nas': '0.6', '/blog': '0.6', '/ochrana-soukromi': '0.2', '/ai-agenti-ostrava': '0.8', '/ai-agenti-brno': '0.8' }
const urls = [
  ...Object.keys(PAGES).map((path) => `  <url>\n    <loc>${metaFor(path).url}</loc>\n    <priority>${priority[path] || '0.5'}</priority>\n  </url>`),
  ...posts.map((post) => `  <url>\n    <loc>${metaFor(postPath(post)).url}</loc>${postIsoDate(post) ? `\n    <lastmod>${postIsoDate(post)}</lastmod>` : ''}\n    <priority>0.5</priority>\n  </url>`)
]
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)

console.log(`prerender: ${files.length} stránek + sitemap.xml`)
