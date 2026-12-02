import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { layout, missing, missingArabic, pages, welcomeInit } from './src/pages.mjs';

const file = pathname => new URL(pathname, import.meta.url);
const text = pathname => readFile(file(pathname), 'utf8');
const html = 'text/html; charset=utf-8';
const records = Object.fromEntries(Object.entries(pages).map(([path, page]) => [path, [html, layout(page, path)]]));
records['/site.css'] = ['text/css; charset=utf-8', await text('src/site.css')];
records['/about.css'] = ['text/css; charset=utf-8', await text('src/about.css')];
records['/about.js'] = ['text/javascript; charset=utf-8', await text('src/about.js')];
records['/site.js'] = ['text/javascript; charset=utf-8', await text('src/site.js')];
for (const image of ['riyadh.webp', 'portrait-desktop.webp', 'portrait-mobile.webp', 'portrait-cutout.webp', 'about-logo-tuwaiq.webp', 'about-logo-ammn.webp', 'credential-jira.webp', 'credential-tuwaiq.webp', 'credential-ibm-support.webp', 'credential-cisco.webp', 'credential-ibm-data.webp', 'about-logo-sdaia.webp', 'about-site-ar-wide.webp', 'about-site-ar-phone.webp', 'about-site-en-wide.webp', 'about-site-en-phone.webp']) {
  records['/' + image] = ['image/webp', (await readFile(file('src/' + image))).toString('base64')];
}
records['/about-logo-moe.svg'] = ['image/svg+xml', await text('src/about-logo-moe.svg')];
records['/nawaf-resume.pdf'] = ['application/pdf', (await readFile(file('src/nawaf-resume.pdf'))).toString('base64')];
for (const weight of [400, 500]) {
  const fontPath = 'fonts/plex-arabic-' + weight + '.woff2';
  records['/' + fontPath] = ['font/woff2', (await readFile(file('src/' + fontPath))).toString('base64')];
}
records['/fonts/OFL.txt'] = ['text/plain; charset=utf-8', await text('src/fonts/OFL.txt')];
records['/favicon.svg'] = ['image/svg+xml', await text('src/favicon.svg')];
records['/robots.txt'] = ['text/plain; charset=utf-8', 'User-agent: *\nDisallow:\n'];

const runtime = await text('src/worker.mjs');
const scriptHash = createHash('sha256').update(welcomeInit).digest('base64');
const worker = `const welcomeScriptHash = ${JSON.stringify(scriptHash)};\nconst responses = ${JSON.stringify(records)};\nconst arabicNotFound = ${JSON.stringify([html, layout(missingArabic, '/ar/404')])};\nconst notFound = ${JSON.stringify([html, layout(missing, '/404')])};\n${runtime}`;
await mkdir(file('dist/'), { recursive: true });
await writeFile(file('dist/worker.mjs'), worker);
console.log(`Built ${Object.keys(pages).length} pages and ${Object.keys(records).length - Object.keys(pages).length} assets.`);
