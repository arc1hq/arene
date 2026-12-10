import { defineCollections, defineConfig } from "fumadocs-mdx/config"
import { remarkDirectiveAdmonition, remarkMdxFiles, remarkSteps } from "fumadocs-core/mdx-plugins"
import remarkDirective from "remark-directive"
import { z } from "zod"
import { rehypeHighlights } from "./plugins/rehype-highlights"
import { remarkLiteralDirectives } from "./plugins/remark-literal-directives"
import { remarkPackageManager } from "./plugins/remark-package-manager"
import { remarkRegistrySource } from "./plugins/remark-registry-source"

export const docs = defineCollections({
  type: "doc",
  dir: "content/docs",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().default(0),
    group: z.string().optional(),
  }),
})

export default defineConfig({
  mdxOptions: {
    remarkPlugins: (v) => [
      remarkDirective,
      remarkLiteralDirectives,
      [
        remarkDirectiveAdmonition,
        {
          tags: {
            CalloutContainer: "DocsAlert",
            CalloutTitle: "AlertTitle",
            CalloutDescription: "AlertDescription",
          },
          types: {
            note: "default",
            info: "info",
            tip: "success",
            success: "success",
            warn: "warning",
            warning: "warning",
            caution: "warning",
            danger: "destructive",
            error: "destructive",
          },
        },
      ],
      [remarkSteps, { steps: "mdx-steps", step: "mdx-step" }],
      remarkMdxFiles,
      remarkRegistrySource,
      remarkPackageManager,
      ...v,
    ],
    remarkImageOptions: { useImport: false },
    rehypeCodeOptions: false,
    rehypePlugins: [rehypeHighlights],
  },
})
