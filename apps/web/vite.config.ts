import path from "node:path"
import { defineConfig } from "vite"
import viteReact from "@vitejs/plugin-react"
import stylex from "@stylexjs/unplugin/vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import mdx from "fumadocs-mdx/vite"
import { agentDiscovery, sitemapFix } from "./plugins/agent-discovery"
import { docsIndexRedirect } from "./plugins/docs-index-redirect"
import { docsMarkdown } from "./plugins/docs-markdown"
import { docsSearchIndex } from "./plugins/docs-search-index"
import { docsSourceHmr } from "./plugins/docs-source-hmr"
import { stylexTokenCheck } from "./plugins/stylex-token-check"
import { areneRegistry } from "./plugins/registry"
import {
  docMarkdownPath,
  docsEntryPath,
  llmsFullTxtPath,
  llmsTxtPath,
  registryDir,
  siteConfig,
} from "./src/config/site"
import { searchIndexPath } from "./src/lib/search-index"

const redirects = [{ from: "/docs", to: docsEntryPath }]
const isRedirect = (pathname: string) =>
  redirects.some((redirect) => redirect.from === pathname.replace(/\/$/, ""))

const workspaceRoot = path.resolve(import.meta.dirname, "../..")

export default defineConfig({
  server: { port: 3000 },
  resolve: { tsconfigPaths: true },
  environments: { client: { optimizeDeps: { entries: ["src/**/*.{ts,tsx}"] } } },
  build: { cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"] },
  plugins: [
    stylex({
      unstable_moduleResolution: { type: "commonJS", rootDir: workspaceRoot },
      aliases: {
        "@ui/*": [path.join(workspaceRoot, "packages/ui/src/*")],
        "@icons/*": [path.join(workspaceRoot, "packages/icons/src/icons/*")],
        "@/*": [path.join(workspaceRoot, "apps/web/src/*")],
      },
      useCSSLayers: { before: ["arene.base"] },
    }),
    stylexTokenCheck(),
    docsSourceHmr(),
    mdx(),
    docsMarkdown({
      siteUrl: siteConfig.url,
      markdownPath: docMarkdownPath,
      llmsTxtPath,
      llmsFullTxtPath,
    }),
    agentDiscovery({
      siteUrl: siteConfig.url,
      markdownPath: docMarkdownPath,
      llmsTxtPath,
      llmsFullTxtPath,
      docsEntryPath,
      registryDir,
    }),
    docsSearchIndex({ path: searchIndexPath }),
    areneRegistry({ siteUrl: siteConfig.url }),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        filter: ({ path }) =>
          !isRedirect(path) && !path.includes("#") && (path === "/" || !path.endsWith("/")),
      },
      pages: [
        {
          path: "/404",
          prerender: { outputPath: "/404.html", autoSubfolderIndex: false },
          sitemap: { exclude: true },
        },
        ...redirects.map(({ from }) => ({ path: from, sitemap: { exclude: true } })),
      ],
      sitemap: { enabled: true, host: siteConfig.url },
    }),
    docsIndexRedirect(redirects),
    sitemapFix(),
    viteReact(),
  ],
})
