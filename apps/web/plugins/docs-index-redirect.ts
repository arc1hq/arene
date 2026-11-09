import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"
import type { Plugin } from "vite"

export type Redirect = { from: string; to: string }

function stub(to: string) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Redirecting…</title>
    <meta http-equiv="refresh" content="0; url=${to}" />
    <link rel="canonical" href="${to}" />
    <meta name="robots" content="noindex" />
    <script>
      location.replace("${to}")
    </script>
  </head>
  <body>
    <p>Redirecting to <a href="${to}">${to}</a>.</p>
  </body>
</html>
`
}

export function docsIndexRedirect(redirects: Redirect[]): Plugin {
  return {
    name: "carbon:docs-index-redirect",
    apply: "build",
    applyToEnvironment: (environment) => environment.name === "client",
    async closeBundle() {
      const outDir = path.resolve(
        this.environment.config.root,
        this.environment.config.build.outDir,
      )

      for (const { from, to } of redirects) {
        const file = path.join(outDir, from.replace(/^\/+/, ""), "index.html")
        await mkdir(path.dirname(file), { recursive: true })
        await writeFile(file, stub(to))
      }
    },
  }
}
