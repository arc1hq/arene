import { readFileSync, writeFileSync } from "node:fs"

const PRODUCTION = "https://carbon.style/r/{name}.json"

const [configFile, baseUrl] = process.argv.slice(2)
const config = JSON.parse(readFileSync(configFile, "utf8"))
const expected = `${baseUrl}/r/{name}.json`
const original = config.registries?.["@carbon"]

if (original !== expected && original !== PRODUCTION) {
  throw new Error(`@carbon is ${original}, neither ${expected} nor ${PRODUCTION}`)
}
if (config.rsc !== true) throw new Error(`rsc is ${config.rsc}, not true`)

if (original === expected) {
  console.log(`@carbon is ${expected}`)
} else {
  config.registries["@carbon"] = expected
  writeFileSync(configFile, `${JSON.stringify(config, null, 2)}\n`)
  console.log(`@carbon was ${original}; rewrote it to ${expected}`)
}
