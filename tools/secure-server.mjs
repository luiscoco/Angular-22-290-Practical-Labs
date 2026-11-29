import { createServer, request } from 'node:http';
import { randomBytes } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = resolve('dist/angular-practical-labs/browser');
const mime = {
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};
createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  if (/^\/(api|bff|inventory)(\/|$)/.test(url.pathname)) {
    const proxy = request(
      {
        hostname: '127.0.0.1',
        port: url.pathname.startsWith('/inventory') ? 4401 : 4300,
        path: req.url,
        method: req.method,
        headers: req.headers,
      },
      (upstream) => {
        res.writeHead(upstream.statusCode ?? 502, upstream.headers);
        upstream.pipe(res);
      },
    );
    proxy.on('error', () => {
      res.writeHead(502);
      res.end('Start the lesson API');
    });
    req.pipe(proxy);
    return;
  }
  try {
    let path = resolve(root, '.' + decodeURIComponent(url.pathname));
    if (path !== root && !path.startsWith(root + sep)) {
      res.writeHead(403);
      res.end();
      return;
    }
    try {
      if ((await stat(path)).isDirectory()) path = resolve(path, 'index.html');
    } catch {
      path = resolve(root, 'index.html');
    }
    let bytes = await readFile(path);
    const nonce = randomBytes(24).toString('base64');
    if (extname(path) === '.html') {
      bytes = Buffer.from(
        bytes
          .toString()
          .replace('<app-root', '<app-root ngCspNonce="' + nonce + '"')
          .replace(/<script\b/g, '<script nonce="' + nonce + '"')
          .replace(/<style\b/g, '<style nonce="' + nonce + '"'),
      );
      res.setHeader(
        'Content-Security-Policy',
        `default-src 'self'; script-src 'self' 'nonce-${nonce}'; style-src 'self' 'nonce-${nonce}'; img-src 'self' data:; connect-src 'self'; frame-src http://localhost:4202; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; require-trusted-types-for 'script'; trusted-types angular angular#bundler course-worker;`,
      );
    }
    res.setHeader(
      'Content-Type',
      extname(path) === '.html'
        ? 'text/html; charset=utf-8'
        : (mime[extname(path)] ?? 'application/octet-stream'),
    );
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Cache-Control', 'no-cache');
    res.end(bytes);
  } catch {
    res.writeHead(404);
    res.end('Build the application first');
  }
}).listen(4400, '127.0.0.1', () => console.log('Production PWA/CSP preview http://localhost:4400'));
