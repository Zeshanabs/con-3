// Regenerates public/sitemap.xml from the routes + JSON data. Runs automatically before `npm run build`.
// Change SITE if the domain changes.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://kharalsventures.com';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => JSON.parse(readFileSync(join(root, 'src', 'data', f), 'utf8'));

const routes = ['/', '/company', '/services', '/projects', '/tenders', '/real-estate', '/qhse', '/careers', '/contact'];
read('services.json').forEach((s) => routes.push(`/services/${s.slug}`));
read('projects.json').forEach((p) => routes.push(`/projects/${p.slug}`));

const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${SITE}${r}</loc><lastmod>${today}</lastmod><priority>${r === '/' ? '1.0' : r.split('/').length > 2 ? '0.6' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(root, 'public', 'sitemap.xml'), xml);
console.log(`sitemap.xml: ${routes.length} URLs`);
