import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { site } from '../src/data/site.ts';
import { structuredData, socialImage } from '../src/data/seo.ts';

const root = new URL('../', import.meta.url);
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const title = escape(site.title);
const description = escape(site.description);
const canonical = `${site.url}/`;
const metadata = `<!-- seo:start -->
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="author" content="${escape(site.name)}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="es_BO" />
    <meta property="og:site_name" content="${escape(site.name)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${socialImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="World Tech Bolivia: software, informática forense, recuperación de datos y servicio técnico" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${socialImage}" />
    <meta name="twitter:image:alt" content="Soluciones tecnológicas de World Tech Bolivia" />
    <script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>
    <!-- seo:end -->`;
const indexUrl = new URL('index.html', root);
const html = await readFile(indexUrl, 'utf8');
if (!/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/.test(html)) throw new Error('Falta el bloque SEO en index.html.');
const outputs = new Map([
  [indexUrl, html.replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, metadata)],
  [new URL('public/robots.txt', root), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`],
  [new URL('public/sitemap.xml', root), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${canonical}</loc></url>\n</urlset>\n`],
]);
for (const [url, content] of outputs) {
  if (process.argv.includes('--check')) {
    if (await readFile(url, 'utf8') !== content) throw new Error(`SEO desactualizado: ${fileURLToPath(url)}. Ejecuta npm run seo.`);
  } else await writeFile(url, content, 'utf8');
}
console.log(process.argv.includes('--check') ? 'SEO, sitemap y robots sincronizados.' : 'SEO, sitemap y robots generados.');
