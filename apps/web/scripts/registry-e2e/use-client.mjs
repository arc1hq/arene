import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"

const [app, baseUrl] = process.argv.slice(2)
const dir = path.join(app, "src/components/ui")
const DIRECTIVE = /^["']use client["']/

const stripped = []
let directives = 0
for (const entry of readdirSync(dir).filter((name) => name.endsWith(".tsx"))) {
  const name = entry.slice(0, -".tsx".length)
  const response = await fetch(`${baseUrl}/r/${name}.json`)
  if (!response.ok) throw new Error(`${baseUrl}/r/${name}.json: ${response.status}`)
  const item = await response.json()
  if (!item.files.some((file) => DIRECTIVE.test(file.content))) continue
  directives += 1
  if (!DIRECTIVE.test(readFileSync(path.join(dir, entry), "utf8"))) stripped.push(entry)
}

if (directives === 0)
  throw new Error('no written component starts with "use client" in the registry')
if (stripped.length > 0) throw new Error(`"use client" was stripped from ${stripped.join(" ")}`)
console.log(`${directives} files keep "use client"`)
