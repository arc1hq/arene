import { execFileSync } from "node:child_process"
import { createHash } from "node:crypto"
import { readdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import type { Plugin } from "vite"
import { homeMarkdownPath } from "../src/config/site"
import { readPages } from "./docs-markdown"
import { sourcesEmbeddedBy } from "./embedded-sources"

type Options = {
  siteUrl: string
  markdownPath: (slug: string) => string
  llmsTxtPath: string
  llmsFullTxtPath: string
  docsEntryPath: string
  registryDir: string
}

const WEB_ROOT = path.resolve(import.meta.dirname, "..")
const SKILLS_DIR = path.join(WEB_ROOT, "public/.well-known/agent-skills")
const SKILLS_INDEX = "/.well-known/agent-skills/index.json"
const API_CATALOG = "/.well-known/api-catalog"
const LINKSET = 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"'

function apiCatalog({ siteUrl, docsEntryPath, registryDir }: Options) {
  const absolute = (pathname: string) => new URL(pathname, siteUrl).href
  return `${JSON.stringify(
    {
      linkset: [
        {
          anchor: absolute(`${registryDir}/registry.json`),
          "service-desc": [
            { href: "https://ui.shadcn.com/schema/registry.json", type: "application/schema+json" },
          ],
          "service-doc": [{ href: absolute(docsEntryPath), type: "text/html" }],
        },
      ],
    },
    null,
    2,
  )}\n`
}

async function skillsIndex() {
  const names = (await readdir(SKILLS_DIR, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()

  const skills = await Promise.all(
    names.map(async (name) => {
      const source = await readFile(path.join(SKILLS_DIR, name, "SKILL.md"))
      const description = /^description:\s*(.+)$/m.exec(source.toString("utf8"))?.[1]
      if (!description) throw new Error(`agent skill "${name}" has no description`)
      return {
        name,
        type: "skill-md",
        description,
        url: `/.well-known/agent-skills/${name}/SKILL.md`,
        digest: `sha256:${createHash("sha256").update(source).digest("hex")}`,
      }
    }),
  )

  return `${JSON.stringify(
    { $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json", skills },
    null,
    2,
  )}\n`
}

const link = (...targets: string[]) => `  Link: ${targets.join(", ")}`

function placeholderSlugs(slugs: string[]) {
  const depths = new Set(slugs.map((slug) => slug.split("/").length))
  return [...depths]
    .sort((a, b) => a - b)
    .map((depth) => Array.from({ length: depth }, (_, index) => `:p${index + 1}`).join("/"))
}

async function headersFile(options: Options) {
  const { siteUrl, markdownPath, llmsTxtPath, llmsFullTxtPath, docsEntryPath, registryDir } =
    options
  const pages = await readPages()
  const llms = `<${llmsTxtPath}>; rel="describedby"; type="text/markdown"`

  const rules = [
    [
      "/*",
      "  X-Content-Type-Options: nosniff",
      "  Referrer-Policy: strict-origin-when-cross-origin",
    ],
    ["/assets/*", "  Cache-Control: public, max-age=31536000, immutable"],
    [
      "/",
      link(
        llms,
        `<${docsEntryPath}>; rel="service-doc"; type="text/html"`,
        `<${SKILLS_INDEX}>; rel="describedby"; type="application/json"`,
        `</sitemap.xml>; rel="sitemap"; type="application/xml"`,
        `<${API_CATALOG}>; rel="api-catalog"; type="application/linkset+json"`,
      ),
    ],
    [API_CATALOG, `  Content-Type: ${LINKSET}`],
    [llmsTxtPath, "  Content-Type: text/markdown; charset=utf-8"],
    [
      homeMarkdownPath,
      "  Content-Type: text/markdown; charset=utf-8",
      link(`<${new URL("/", siteUrl).href}>; rel="canonical"`),
    ],
    [llmsFullTxtPath, "  Content-Type: text/markdown; charset=utf-8"],
    [SKILLS_INDEX, "  Content-Type: application/json; charset=utf-8"],
    [
      `${registryDir}/*`,
      "  Content-Type: application/json; charset=utf-8",
      "  Access-Control-Allow-Origin: *",
      "  Cache-Control: public, max-age=0, must-revalidate",
    ],
    ...placeholderSlugs(pages.map(({ slug }) => slug)).flatMap((slug) => {
      const page = `/docs/${slug}`
      const markdown = markdownPath(slug)
      return [
        [page, link(`<${markdown}>; rel="alternate"; type="text/markdown"`, llms)],
        [
          markdown,
          "  ! Link",
          "  Content-Type: text/markdown; charset=utf-8",
          link(`<${new URL(page, siteUrl).href}>; rel="canonical"`),
        ],
      ]
    }),
  ]

  return `${rules.map((rule) => rule.join("\n")).join("\n\n")}\n`
}

function lastCommitDate(files: string[]) {
  try {
    const date = execFileSync("git", ["log", "-1", "--format=%cs", "--", ...files], {
      cwd: WEB_ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim()
    return date || undefined
  } catch {
    return undefined
  }
}

async function fixSitemap(file: string) {
  const pages = new Map((await readPages()).map((page) => [`/docs/${page.slug}`, page.file]))
  const xml = await readFile(file, "utf8")

  const fixed = xml
    .replace(
      'xmlns="https://www.sitemaps.org/schemas/sitemap/0.9"',
      'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    )
    .replace(
      /<loc>([^<]+)<\/loc>(\s*)<lastmod>[^<]*<\/lastmod>/g,
      (match, loc: string, space: string) => {
        const doc = pages.get(new URL(loc).pathname)
        const date = doc && lastCommitDate([doc, ...sourcesEmbeddedBy(doc)])
        return date ? `<loc>${loc}</loc>${space}<lastmod>${date}</lastmod>` : match
      },
    )

  if (!fixed.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"')) {
    throw new Error(`sitemap at ${file} has an unexpected namespace; check TanStack's output`)
  }
  await writeFile(file, fixed)
}

export function agentDiscovery(options: Options): Plugin {
  return {
    name: "carbon:agent-discovery",
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const pathname = request.url?.split("?")[0]
        if (pathname === API_CATALOG) {
          response.setHeader("Content-Type", LINKSET)
          response.end(apiCatalog(options))
          return
        }
        if (pathname !== SKILLS_INDEX) return next()
        try {
          response.setHeader("Content-Type", "application/json; charset=utf-8")
          response.end(await skillsIndex())
        } catch (error) {
          next(error)
        }
      })
    },
    async generateBundle() {
      if (this.environment.name !== "client") return
      this.emitFile({ type: "asset", fileName: SKILLS_INDEX.slice(1), source: await skillsIndex() })
      this.emitFile({ type: "asset", fileName: API_CATALOG.slice(1), source: apiCatalog(options) })
      this.emitFile({ type: "asset", fileName: "_headers", source: await headersFile(options) })
    },
  }
}

export function sitemapFix(): Plugin {
  return {
    name: "carbon:sitemap-fix",
    apply: "build",
    enforce: "post",
    buildApp: {
      order: "post",
      async handler(builder) {
        const client = builder.environments.client
        if (!client) return
        const outDir = path.resolve(client.config.root, client.config.build.outDir)
        await fixSitemap(path.join(outDir, "sitemap.xml"))
      },
    },
  }
}
