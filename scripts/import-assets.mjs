// Copies images and PDFs from the old Webflow site into this repo.
// Files that already exist are left alone. Fails if anything can't be fetched,
// so an incomplete site is never published.
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const { base, files } = JSON.parse(await readFile('src/data/assets.json', 'utf8'));
const exists = (p) => access(p).then(() => true, () => false);
const failed = [];

for (const { dest, source } of files) {
  if (await exists(dest)) continue;
  try {
    const res = await fetch(base + source);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await mkdir(dirname(dest), { recursive: true });
    await writeFile(dest, Buffer.from(await res.arrayBuffer()));
    console.log(`saved  ${dest}`);
  } catch (err) {
    failed.push(dest);
    console.error(`FAILED ${dest}: ${err.message}`);
  }
}

if (failed.length) {
  console.error(`\n${failed.length} file(s) could not be imported.`);
  process.exit(1);
}
console.log('All assets are in the repo.');
