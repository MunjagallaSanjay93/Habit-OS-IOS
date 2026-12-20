import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
const types = {
  '.json':'application/json',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.html': 'text/html',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
}
const port = Number(process.argv[2] || 4173)
createServer(async (req, res) => {
  const name = req.url.split('?')[0].replace(/^\//, '') || 'index.html'
  try {
    if (
      !/^(assets\/)?[a-zA-Z0-9_.-]+\.[a-zA-Z]+$/.test(name) ||
      !types[extname(name)]
    )
      throw Error()
    const bytes = await readFile(new URL('./dist/' + name, import.meta.url))
    res.writeHead(200, {
      'Content-Type': types[extname(name)],
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy':
        "default-src 'self'; script-src 'self' https://apis.google.com https://www.gstatic.com; frame-src https://*.firebaseapp.com https://accounts.google.com; connect-src 'self' https://*.googleapis.com https://*.firebaseapp.com https://accounts.google.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
    })
    res.end(bytes)
  } catch {
    res.writeHead(404)
    res.end()
  }
}).listen(port, '127.0.0.1', () =>
  console.log(
    'Open http://127.0.0.1:' +
      port +
      '/ in your browser. Press Ctrl+C to stop.',
  ),
)
