import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { layout, missing, pages, welcomeInit } from './src/pages.mjs';

const file = pathname => new URL(pathname, import.meta.url);
const text = pathname => readFile(file(pathname), 'utf8');
const html = 'text/html; charset=utf-8';
const records = Object.fromEntries(Object.entries(pages).map(([path, page]) => [path, [html, layout(page, path)]]));
records['/site.css'] = ['text/css; charset=utf-8', await text('src/site.css')];
records['/site.js'] = ['text/javascript; charset=utf-8', await text('src/site.js')];
records['/riyadh.webp'] = ['image/webp', (await readFile(file('src/riyadh.webp'))).toString('base64')];
records['/favicon.svg'] = ['image/svg+xml', await text('src/favicon.svg')];
records['/robots.txt'] = ['text/plain; charset=utf-8', 'User-agent: *\nDisallow:\n'];

const runtime = await text('src/worker.mjs');
const scriptHash = createHash('sha256').update(welcomeInit).digest('base64');
const worker = `const welcomeScriptHash = ${JSON.stringify(scriptHash)};\nconst responses = ${JSON.stringify(records)};\nconst notFound = ${JSON.stringify([html, layout(missing, '')])};\n${runtime}`;
await mkdir(file('dist/'), { recursive: true });
await writeFile(file('dist/worker.mjs'), worker);
console.log(`Built ${Object.keys(pages).length} pages and ${Object.keys(records).length - Object.keys(pages).length} assets.`);
