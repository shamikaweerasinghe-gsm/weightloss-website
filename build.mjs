import { mkdir, copyFile } from 'node:fs/promises';

const source = new URL('./', import.meta.url);
const output = new URL('./dist/', source);
await mkdir(new URL('assets/', output), { recursive: true });

for (const file of ['index.html', 'styles.css', 'app.js', 'signup.js', 'assets/wellbeing-bowl.svg', 'favicon.svg', 'robots.txt', 'sitemap.xml', '_headers']) {
  await copyFile(new URL(file, source), new URL(file, output));
}

console.log('Website ready in dist/');
