import {
  docMarkdownPath,
  docsEntrySlug,
  homeMarkdownPath,
  llmsTxtPath,
  siteConfig,
} from "../src/config/site"

type Env = { ASSETS: { fetch: (request: Request) => Promise<Response> } }

const NOT_FOUND_PAGE = "/404"

function quality(accept: string, type: string) {
  let best = 0
  for (const part of accept.split(",")) {
    const [range = "", ...params] = part.split(";").map((piece) => piece.trim())
    if (range.toLowerCase() !== type) continue
    const q = params.find((param) => param.startsWith("q="))
    best = Math.max(best, q ? Number(q.slice(2)) || 0 : 1)
  }
  return best
}

export function prefersMarkdown(accept: string | null) {
  if (!accept) return false
  const markdown = quality(accept, "text/markdown")
  return markdown > 0 && markdown >= quality(accept, "text/html")
}

export function markdownPath(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/"
  if (path === "/" || path === homeMarkdownPath) return llmsTxtPath
  if (path === "/docs") return docMarkdownPath(docsEntrySlug)
  if (path.startsWith("/docs/") && !path.endsWith(".md")) return docMarkdownPath(path.slice(6))
  return undefined
}

const notFoundMarkdown = (pathname: string) =>
  [
    "# Not found",
    "",
    `There is no page at \`${pathname}\` on ${siteConfig.name}.`,
    "",
    `- [Every page, as Markdown](${new URL(llmsTxtPath, siteConfig.url).href})`,
    `- [Installation](${new URL(docMarkdownPath(docsEntrySlug), siteConfig.url).href})`,
    "",
  ].join("\n")

function withVary(response: Response, status = response.status) {
  const headers = new Headers(response.headers)
  headers.append("Vary", "Accept")
  return new Response(response.body, { status, statusText: response.statusText, headers })
}

const asset = (env: Env, request: Request, pathname: string) =>
  env.ASSETS.fetch(new Request(new URL(pathname, request.url), { headers: request.headers }))

async function markdown(env: Env, request: Request, url: URL) {
  const path = markdownPath(url.pathname)
  const response = path ? await asset(env, request, path) : undefined
  const page = url.pathname === homeMarkdownPath ? "/" : url.pathname
  const canonical = `<${new URL(page, siteConfig.url).href}>; rel="canonical"`

  if (response?.ok) {
    const headers = new Headers(response.headers)
    headers.set("Content-Type", "text/markdown; charset=utf-8")
    headers.set("Link", canonical)
    headers.append("Vary", "Accept")
    return new Response(response.body, { status: 200, headers })
  }

  return new Response(notFoundMarkdown(url.pathname), {
    status: 404,
    headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" },
  })
}

export default {
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url)

    if (url.pathname === homeMarkdownPath || prefersMarkdown(request.headers.get("Accept"))) {
      return markdown(env, request, url)
    }

    const response = await env.ASSETS.fetch(request)
    if (response.status !== 404) return withVary(response)

    const page = await asset(env, request, NOT_FOUND_PAGE)
    return withVary(page.ok ? page : response, 404)
  },
}
