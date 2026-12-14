import { mkdir, copyFile, cp, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { langcrownFiles } from './langcrown-files.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const target = path.join(root, 'dist');
await mkdir(target, { recursive: true });
for (const file of ['index.html', 'styles.css', 'script.js', '_headers']) {
  await copyFile(path.join(root, file), path.join(target, file));
}
try {
  await access(path.join(root, 'assets'));
  await cp(path.join(root, 'assets'), path.join(target, 'assets'), { recursive: true });
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
for (const file of langcrownFiles) {
  const out = path.join(target, file);
  await mkdir(path.dirname(out), { recursive: true });
  await copyFile(path.join(root, file), out);
}
console.log('Static site built: dist/');
