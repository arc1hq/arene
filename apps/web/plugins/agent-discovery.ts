import { createHash } from "node:crypto"
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import type { Plugin } from "vite"
import { changelogFeedPath } from "../src/config/site"
import { releases } from "../src/lib/changelog"
import { agentSkills, agentSkillsDir, agentSkillsIndex } from "./agent-skills"
import { changelogFeed } from "./changelog-feed"
import { readPages } from "./docs-markdown"
import { sourcesEmbeddedBy } from "./embedded-sources"
import { commitDates } from "./git-dates"

type Options = {
  siteUrl: string
  markdownPath: (slug: string) => string
  llmsTxtPath: string
  llmsFullTxtPath: string
  docsEntryPath: string
  registryDir: string
}

const API_CATALOG = "/.well-known/api-catalog"
const LINKSET = 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"'
const ATOM = "application/atom+xml; charset=utf-8"

function apiCatalog({ siteUrl, docsEntryPath, registryDir }: Options) {
  const absolute = (pathname: string) => new URL(pathname, siteUrl).href
  return `${JSON.stringify(
    {
      linkset: [
        {
          anchor: absolute(API_CATALOG),
          item: [{ href: absolute(`${registryDir}/registry.json`), type: "application/json" }],
        },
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
  const skills = (await agentSkills()).map(({ name, description, url, source }) => ({
    name,
    type: "skill-md",
    description,
    url,
    digest: `sha256:${createHash("sha256").update(source).digest("hex")}`,
  }))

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
        `<${agentSkillsIndex}>; rel="describedby"; type="application/json"`,
        `</sitemap.xml>; rel="sitemap"; type="application/xml"`,
        `<${API_CATALOG}>; rel="api-catalog"; type="application/linkset+json"`,
      ),
    ],
    [API_CATALOG, `  Content-Type: ${LINKSET}`],
    [llmsTxtPath, "  Content-Type: text/markdown; charset=utf-8"],
    [llmsFullTxtPath, "  Content-Type: text/markdown; charset=utf-8"],
    [changelogFeedPath, `  Content-Type: ${ATOM}`],
    [agentSkillsIndex, "  Content-Type: application/json; charset=utf-8"],
    [`${agentSkillsDir}/:name/SKILL.md`, "  Content-Type: text/markdown; charset=utf-8"],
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

async function fixSitemap(file: string) {
  const pages = new Map((await readPages()).map((page) => [`/docs/${page.slug}`, page.file]))
  const xml = await readFile(file, "utf8")
  const lastCommit = commitDates()

  const fixed = xml
    .replace(/\s*<url>\s*<loc>[^<]*#[^<]*<\/loc>[\s\S]*?<\/url>/g, "")
    .replace(
      'xmlns="https://www.sitemaps.org/schemas/sitemap/0.9"',
      'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    )
    .replace(
      /<loc>([^<]+)<\/loc>(\s*)<lastmod>[^<]*<\/lastmod>/g,
      (match, loc: string, space: string) => {
        const doc = pages.get(new URL(loc).pathname)
        const date = doc && lastCommit([doc, ...sourcesEmbeddedBy(doc)])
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
    name: "arene:agent-discovery",
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const pathname = request.url?.split("?")[0]
        if (pathname === API_CATALOG) {
          response.setHeader("Content-Type", LINKSET)
          response.end(apiCatalog(options))
          return
        }
        if (pathname === changelogFeedPath) {
          response.setHeader("Content-Type", ATOM)
          response.end(changelogFeed(releases, options.siteUrl))
          return
        }
        try {
          if (pathname === agentSkillsIndex) {
            response.setHeader("Content-Type", "application/json; charset=utf-8")
            response.end(await skillsIndex())
            return
          }
          const skill = (await agentSkills()).find(
            ({ url, fromRepo }) => fromRepo && url === pathname,
          )
          if (!skill) return next()
          response.setHeader("Content-Type", "text/markdown; charset=utf-8")
          response.end(skill.source)
        } catch (error) {
          next(error)
        }
      })
    },
    async generateBundle() {
      if (this.environment.name !== "client") return
      this.emitFile({
        type: "asset",
        fileName: agentSkillsIndex.slice(1),
        source: await skillsIndex(),
      })
      for (const skill of await agentSkills()) {
        if (skill.fromRepo) {
          this.emitFile({ type: "asset", fileName: skill.url.slice(1), source: skill.source })
        }
      }
      this.emitFile({ type: "asset", fileName: API_CATALOG.slice(1), source: apiCatalog(options) })
      this.emitFile({
        type: "asset",
        fileName: changelogFeedPath.slice(1),
        source: changelogFeed(releases, options.siteUrl),
      })
      this.emitFile({ type: "asset", fileName: "_headers", source: await headersFile(options) })
    },
  }
}

export function sitemapFix(): Plugin {
  return {
    name: "arene:sitemap-fix",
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
