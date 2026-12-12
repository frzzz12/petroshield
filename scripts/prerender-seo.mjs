import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { seoRoutes } from '../src/config/seoRoutes.js';
import { siteConfig } from '../src/config/siteConfig.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const baseHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(baseHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteSeo(html, routePath, meta) {
  const title = typeof meta.title === 'object' ? meta.title.en : meta.title;
  const desc = typeof meta.description === 'object' ? meta.description.en : meta.description;
  const canonical = `${siteConfig.siteUrl}${routePath === '/' ? '/' : routePath}`;
  const robots = meta.noindex ? 'noindex, nofollow' : 'index, follow';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.companyName,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/assets/logo.png`,
    email: siteConfig.primaryEmail,
    description: desc,
  };

  let out = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*">/i,
      `<meta name="description" content="${escapeHtml(desc)}">`
    )
    .replace(
      /<meta name="keywords" content="[^"]*">/i,
      `<meta name="keywords" content="${escapeHtml(meta.keywords || '')}">`
    )
    .replace(
      /<meta name="robots" content="[^"]*">/i,
      `<meta name="robots" content="${robots}">`
    )
    .replace(
      /<meta property="og:title" content="[^"]*">/i,
      `<meta property="og:title" content="${escapeHtml(title)}">`
    )
    .replace(
      /<meta property="og:description" content="[^"]*">/i,
      `<meta property="og:description" content="${escapeHtml(desc)}">`
    )
    .replace(
      /<meta property="og:type" content="[^"]*">/i,
      `<meta property="og:type" content="${meta.ogType || 'website'}">`
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*">/i,
      `<meta name="twitter:title" content="${escapeHtml(title)}">`
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*">/i,
      `<meta name="twitter:description" content="${escapeHtml(desc)}">`
    )
    .replace(
      /<link rel="canonical" href="[^"]*">/i,
      `<link rel="canonical" href="${escapeHtml(canonical)}">`
    );

  const ldTag = `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
  out = out.replace('</head>', `  ${ldTag}\n</head>`);
  return out;
}

let generatedCount = 0;
for (const [routePath, meta] of Object.entries(seoRoutes)) {
  const htmlWithSeo = injectRouteSeo(baseHtml, routePath, meta);
  if (routePath === '/') {
    fs.writeFileSync(baseHtmlPath, htmlWithSeo, 'utf8');
  } else {
    const cleanSub = routePath.replace(/^\/+/, '');
    const targetDir = path.join(distDir, cleanSub);
    fs.mkdirSync(targetDir, { recursive: true });
    // Emit both /route/index.html and /route.html for clean URL compatibility across Vite, Vercel, Netlify, & Nginx
    fs.writeFileSync(path.join(targetDir, 'index.html'), htmlWithSeo, 'utf8');
    fs.writeFileSync(path.join(distDir, `${cleanSub}.html`), htmlWithSeo, 'utf8');
  }
  generatedCount++;
}

console.log(`SEO prerendered ${generatedCount} routes (index.html + clean .html) in dist/`);
