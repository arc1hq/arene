import { readdir, readFile } from "node:fs/promises"
import path from "node:path"
import { frontmatter } from "fumadocs-core/content/md/frontmatter"
import { remarkHeading, remarkSteps } from "fumadocs-core/mdx-plugins"
import remarkDirective from "remark-directive"
import remarkGfm from "remark-gfm"
import remarkMdx from "remark-mdx"
import remarkParse from "remark-parse"
import { unified } from "unified"
import type { Plugin } from "vite"
import type { SearchIndex } from "../src/lib/search-index"
import { remarkLiteralDirectives } from "./remark-literal-directives"

type TocItem = { title: string; url: string; depth: number }

const CONTENT_DIR = path.resolve(import.meta.dirname, "../content/docs")

const DEPTHS = new Set([2, 3])

const processor = unified()
  .use(remarkParse)
  .use(remarkMdx)
  .use(remarkGfm)
  .use(remarkDirective)
  .use(remarkLiteralDirectives)
  .use(remarkSteps)
  .use(remarkHeading)

async function pageHeadings(file: string) {
  const { content } = frontmatter(await readFile(file, "utf8"))
  const toc = await new Promise<TocItem[]>((resolve, reject) => {
    processor.run(processor.parse(content), (error, _tree, file) => {
      if (error) reject(error)
      else resolve((file?.data.toc as TocItem[] | undefined) ?? [])
    })
  })

  return toc
    .filter((item) => DEPTHS.has(item.depth))
    .map((item) => ({ id: item.url.slice(1), title: item.title, depth: item.depth }))
}

async function buildIndex(): Promise<SearchIndex> {
  const entries = (await readdir(CONTENT_DIR, { recursive: true })).filter((entry) =>
    entry.endsWith(".mdx"),
  )

  return Promise.all(
    entries.sort().map(async (entry) => ({
      slug: entry.slice(0, -".mdx".length).split(path.sep).join("/"),
      headings: await pageHeadings(path.join(CONTENT_DIR, entry)),
    })),
  )
}

export function docsSearchIndex({ path: url }: { path: string }): Plugin {
  return {
    name: "arene:docs-search-index",
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        if (request.url?.split("?")[0] !== url) return next()
        try {
          response.setHeader("Content-Type", "application/json; charset=utf-8")
          response.end(JSON.stringify(await buildIndex()))
        } catch (error) {
          next(error)
        }
      })
    },
    async generateBundle() {
      if (this.environment.name !== "client") return
      this.emitFile({
        type: "asset",
        fileName: url.slice(1),
        source: JSON.stringify(await buildIndex()),
      })
    },
  }
}
