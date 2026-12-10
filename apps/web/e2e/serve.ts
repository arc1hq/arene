import { createReadStream, existsSync, statSync } from "node:fs"
import { createServer } from "node:http"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "../dist/client")
const port = Number(process.env.PORT ?? 4173)

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".xml": "application/xml",
}

function resolve(pathname: string): string | null {
  const file = path.join(root, decodeURIComponent(pathname))
  if (!file.startsWith(root)) return null
  if (existsSync(file) && statSync(file).isFile()) return file
  const index = path.join(file, "index.html")
  return existsSync(index) ? index : null
}

createServer((request, response) => {
  const { pathname } = new URL(request.url ?? "/", "http://localhost")
  const file = resolve(pathname)
  const target = file ?? path.join(root, "404.html")
  response.writeHead(file ? 200 : 404, {
    "Content-Type": types[path.extname(target)] ?? "application/octet-stream",
  })
  createReadStream(target).pipe(response)
}).listen(port)
