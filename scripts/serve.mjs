import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { langcrownFiles } from './langcrown-files.mjs';

const root = fileURLToPath(new URL(process.argv.includes('--dist') ? '../dist/' : '../', import.meta.url));
const port = Number(process.env.PORT || 4173);
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon' };
const headerRules = await readFile(path.join(root, '_headers'), 'utf8');
const publicHeaders = Object.fromEntries(headerRules.split(/\r?\n/).filter(line => /^\s+[^:]+:/.test(line)).map(line => {
  const colon = line.indexOf(':');
  return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
}));

http.createServer(async (req, res) => {
  try {
    const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (urlPath === '/langcrown') {
      res.writeHead(308, { Location: '/langcrown/' }).end();
      return;
    }
    let relative = urlPath === '/' ? 'index.html' : urlPath.slice(1);
    if (relative === 'langcrown/') relative += 'index.html';
    if (langcrownFiles.includes(relative + '.html')) relative += '.html';
    // Preview only public site files, never source documentation or Git data.
    if (!['index.html', 'styles.css', 'script.js'].includes(relative) && !langcrownFiles.includes(relative)
        && !/^assets\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.[a-zA-Z0-9]+$/.test(relative)) {
      res.writeHead(404).end('Not found'); return;
    }
    const file = path.resolve(root, relative);
    if (!file.startsWith(path.resolve(root) + path.sep) || !(await stat(file)).isFile()) {
      res.writeHead(404).end('Not found'); return;
    }
    const data = await readFile(file);
    res.writeHead(200, { ...publicHeaders, 'Content-Type': mime[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(data);
  } catch {
    res.writeHead(404).end('Not found');
  }
}).listen(port, '127.0.0.1', () => console.log(`Local: http://127.0.0.1:${port}`));
