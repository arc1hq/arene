import { readFileSync } from "node:fs"
import path from "node:path"

const [app, itemFile, kind] = process.argv.slice(2)
const read = (file) => JSON.parse(readFileSync(file, "utf8"))
const item = read(itemFile)
const pkg = read(path.join(app, "package.json"))
const installed = (name) => read(path.join(app, "node_modules", name, "package.json")).version
const nameOf = (dependency) => dependency.slice(0, dependency.lastIndexOf("@"))

const [own, other] =
  kind === "dev" ? ["devDependencies", "dependencies"] : ["dependencies", "devDependencies"]
const wanted = kind === "dev" ? item.devDependencies : item.dependencies
if (!wanted?.length) throw new Error(`init.json has no ${own}`)

const report = []
for (const dependency of wanted) {
  const name = nameOf(dependency)
  if (!pkg[own]?.[name]) throw new Error(`${name} is not in ${own}`)
  if (pkg[other]?.[name]) throw new Error(`${name} is also in ${other}`)
  const range = dependency.slice(name.length + 1)
  const version = installed(name)
  if (/^\d+\.\d+\.\d+$/.test(range) && range !== version) {
    throw new Error(`${name}: init.json pins ${range}, ${version} is installed`)
  }
  report.push(`${name}@${version}`)
}
console.log(report.join(", "))
