import { readFileSync } from "node:fs"

const [itemFile, mode = "targets"] = process.argv.slice(2)
const item = JSON.parse(readFileSync(itemFile, "utf8"))
const theme = item.files.filter((file) => !file.target.startsWith("~"))

if (theme.length === 0) throw new Error(`${itemFile} ships no theme files`)

if (mode === "count") {
  console.log(item.files.length)
} else {
  for (const file of theme) console.log(`src/${file.target}`)
}
