import { mkdir, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { callingCountries } from './phone-number.js';

const source = new URL('./', import.meta.url);
const output = new URL('./dist/', source);
await mkdir(new URL('assets/', output), { recursive: true });
await mkdir(new URL('assets/flags/', output), { recursive: true });
await mkdir(new URL('assets/licenses/', output), { recursive: true });

for (const file of ['index.html', 'styles.css', 'app.js', 'assets/wellbeing-bowl.svg', 'assets/ai-couple.jpg', 'assets/welcome-couple.mp4', 'assets/welcome-en.vtt', 'favicon.svg', 'robots.txt', 'sitemap.xml', '_headers']) {
  await copyFile(new URL(file, source), new URL(file, output));
}

await Promise.all(callingCountries.map(country => copyFile(
  new URL(`node_modules/country-flag-icons/3x2/${country.code}.svg`, source),
  new URL(`assets/flags/${country.code.toLowerCase()}.svg`, output)
)));
for (const [packageName, license, destination] of [
  ['country-flag-icons', 'LICENSE', 'country-flag-icons.txt'],
  ['libphonenumber-js', 'LICENSE', 'libphonenumber-js.txt'],
  ['libphonenumber-js', 'LICENSE.Apache', 'phone-number-metadata.txt']
]) {
  await copyFile(new URL(`node_modules/${packageName}/${license}`, source), new URL(`assets/licenses/${destination}`, output));
}
await build({
  entryPoints: [fileURLToPath(new URL('signup.js', source))],
  outfile: fileURLToPath(new URL('signup.js', output)),
  bundle: true,
  format: 'esm',
  target: 'es2022',
  minify: true
});

console.log('Website ready in dist/');
