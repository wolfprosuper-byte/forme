import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('./dist', import.meta.url))
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8' }

createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname)
  let target = join(root, pathname === '/' ? 'index.html' : pathname)
  if (!existsSync(target) || statSync(target).isDirectory()) target = join(root, 'index.html')
  response.setHeader('Content-Type', types[extname(target)] ?? 'application/octet-stream')
  createReadStream(target).pipe(response)
}).listen(4173, '0.0.0.0', () => console.log('FORME preview ready on port 4173'))
