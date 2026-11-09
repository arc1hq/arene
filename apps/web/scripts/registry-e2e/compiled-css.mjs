import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"

const dir = process.argv[2]
const read = (ext) =>
  readdirSync(dir)
    .filter((file) => file.endsWith(ext))
    .map((file) => readFileSync(path.join(dir, file), "utf8"))
    .join("\n")
const css = read(".css")
const js = read(".js")
const fail = (message) => {
  console.error(message)
  process.exit(1)
}

const declared = new Map()
for (const [, name, value] of css.matchAll(/(--[\w-]+)\s*:\s*([^;}]*)/g)) {
  if (!declared.has(name)) declared.set(name, value.trim())
}
const empty = [...declared].filter(([, value]) => value === "")
if (empty.length) fail(`empty custom properties: ${empty.map(([name]) => name).join(" ")}`)
if (/var\(\s*(--)?\s*\)/.test(css)) fail("a var() with no name")
if (css.includes("--lightningcss-")) {
  fail("light-dark() was downleveled into the lightningcss polyfill")
}

const themed = [...declared].filter(([, value]) => value.includes("light-dark("))
if (themed.length < 20) fail(`only ${themed.length} custom properties hold light-dark() pairs`)

for (const flat of ["--border", "--ring-50"]) {
  if (!declared.get(flat)) fail(`the interop group did not publish ${flat}`)
}

const hashed = [...new Set([...css.matchAll(/var\((--x[\w-]+)/g)].map((match) => match[1]))]
const undeclared = hashed.filter((name) => !declared.has(name))
if (undeclared.length) fail(`StyleX variables read but never declared: ${undeclared.join(" ")}`)

const resolve = (value, depth = 0) => {
  const ref = /^var\((--[\w-]+)\)$/.exec(value)
  if (!ref) return value
  return depth < 8 && declared.has(ref[1]) ? resolve(declared.get(ref[1]), depth + 1) : ""
}
const colour = (value) => /light-dark\(|oklch\(/.test(resolve(value))
if (!colour(declared.get("--border"))) fail("--border does not resolve to a colour")
const fills = [...css.matchAll(/background-color:\s*(var\(--x[\w-]+\))/g)].map((match) => match[1])
if (!fills.some(colour)) fail("no background-color reads a token that resolves to a colour")

const selectors = new Set([...css.matchAll(/\.(x[a-z0-9]{4,})/g)].map((match) => match[1]))
const referenced = new Set()
for (const [, body] of js.matchAll(/\{([^{}]*?)\$\$css:(?:!0|true)\}/g)) {
  for (const [, value] of body.matchAll(/:\s*[`"']([^`"']*)[`"']/g)) {
    for (const name of value.split(/\s+/)) if (name) referenced.add(name)
  }
}
if (referenced.size < 100) fail(`only ${referenced.size} StyleX class names in the bundle`)
const missing = [...referenced].filter((name) => !selectors.has(name))
if (missing.length) {
  fail(
    `${missing.length} class names in the bundle have no rule: ${missing.slice(0, 10).join(" ")}`,
  )
}
if (!/@layer carbon\.base/.test(css)) fail("theme.css's carbon.base layer is missing")
console.log(`${themed.length} light-dark tokens, ${referenced.size} class names, all with rules`)
