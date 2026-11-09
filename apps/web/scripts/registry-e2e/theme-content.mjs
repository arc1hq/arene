import { readFileSync } from "node:fs"
import path from "node:path"

const [app, itemFile] = process.argv.slice(2)
const item = JSON.parse(readFileSync(itemFile, "utf8"))
const theme = item.files.filter((file) => !file.target.startsWith("~"))

const differs = theme.filter((file) => {
  const written = readFileSync(path.join(app, "src", file.target), "utf8")
  return written !== file.content
})
if (differs.length > 0) {
  throw new Error(`written differently from init.json: ${differs.map((f) => f.target).join(" ")}`)
}
console.log(`${theme.length} files`)
