import path from "node:path"
import { stat } from "node:fs/promises"
import { runnerImport } from "vite"
import { initialValues, playgroundCode, type Playground } from "../src/lib/playground"

export const PLAYGROUNDS_DIR = "src/registry/playgrounds"

export const PLAYGROUND_LIB = "src/lib/playground.ts"

const cache = new Map<string, { modified: string; code: Promise<string> }>()

async function evaluate(file: string) {
  const { module } = await runnerImport<{ default: Playground }>(file, {
    configFile: false,
    logLevel: "error",
  })
  return playgroundCode(module.default, initialValues(module.default))
}

export async function defaultPlaygroundCode(root: string, name: string) {
  const file = path.resolve(root, PLAYGROUNDS_DIR, `${name}.controls.ts`)
  const modified = await Promise.all([stat(file), stat(path.resolve(root, PLAYGROUND_LIB))]).then(
    (stats) => stats.map(({ mtimeMs }) => mtimeMs).join(),
    () => {
      throw new Error(`<ComponentPlayground> could not resolve "${name}": no such file ${file}`)
    },
  )
  const cached = cache.get(file)
  if (cached?.modified === modified) return cached.code
  const code = evaluate(file)
  cache.set(file, { modified, code })
  return code
}
