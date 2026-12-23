import path from "node:path"
import type { EnvironmentModuleNode, Plugin } from "vite"
import { docsEmbedding } from "./embedded-sources"
import { PLAYGROUND_LIB } from "./playground-source"
import { TOOLING_SOURCES } from "./remark-registry-source"

const WATCHED = [
  "../../packages/ui/src/base",
  "../../packages/ui/src/lib",
  "../../packages/ui/src/theme",
  "src/registry/demos",
  "src/registry/playgrounds",
]
const WATCHED_FILES = [
  PLAYGROUND_LIB,
  "../../packages/ui/theme.css",
  "../../packages/ui/interop.css",
  ...Object.values(TOOLING_SOURCES),
]

function isEmbeddedSource(file: string, root: string) {
  return (
    WATCHED.some((dir) => file.startsWith(path.resolve(root, dir) + path.sep)) ||
    WATCHED_FILES.some((name) => file === path.resolve(root, name))
  )
}

function isDocModule(id: string) {
  return (
    id.includes(".mdx") && /collection=docs(?:&|$)/.test(id) && !id.includes("only=frontmatter")
  )
}

export function docsSourceHmr(): Plugin {
  let root = process.cwd()

  return {
    name: "arene:docs-source-hmr",
    apply: "serve",
    configResolved(config) {
      root = config.root
    },
    hotUpdate({ file, modules }) {
      if (!isEmbeddedSource(file, root)) return

      const embedding = docsEmbedding(file)
      if (!embedding) return

      const graph = this.environment.moduleGraph
      const docs: EnvironmentModuleNode[] = []

      for (const mod of graph.idToModuleMap.values()) {
        if (!mod.id || !isDocModule(mod.id)) continue
        if (!mod.file || !embedding.has(mod.file)) continue
        graph.invalidateModule(mod)
        docs.push(mod)
      }

      return [...modules, ...docs]
    },
  }
}
