import { readdir, readFile } from "node:fs/promises"
import path from "node:path"
import type { List, ListItem, Root } from "mdast"
import { frontmatter } from "fumadocs-core/content/md/frontmatter"
import remarkDirective from "remark-directive"
import remarkGfm from "remark-gfm"
import remarkMdx from "remark-mdx"
import remarkParse from "remark-parse"
import remarkStringify from "remark-stringify"
import { unified } from "unified"
import { visit } from "unist-util-visit"
import type { Plugin } from "vite"
import {
  docsEntrySlug,
  docsUngroupedLabel,
  installMethods,
  registryDir,
  registryInitItem,
  registryItemPath,
  registryNamespace,
  siteConfig,
} from "../src/config/site"
import { docSections } from "../src/lib/doc-order"
import { agentSkills, agentSkillsIndex, type AgentSkill } from "./agent-skills"
import { remarkRegistrySource } from "./remark-registry-source"
import { remarkLiteralDirectives } from "./remark-literal-directives"

type Options = {
  siteUrl: string
  markdownPath: (slug: string) => string
  llmsTxtPath: string
  llmsFullTxtPath: string
}

type Page = {
  slug: string
  file: string
  title: string
  description: string
  order: number
  group?: string
  content: string
}

const WEB_ROOT = path.resolve(import.meta.dirname, "..")
const CONTENT_DIR = path.join(WEB_ROOT, "content/docs")

const CALLOUT_LABELS: Record<string, string> = {
  note: "Note",
  info: "Info",
  tip: "Tip",
  warn: "Warning",
  warning: "Warning",
  caution: "Warning",
  danger: "Danger",
  error: "Danger",
  success: "Success",
}

type TreeNode = Root["children"][number]

const nameOf = (node: TreeNode) =>
  node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement"
    ? node.attributes.find(
        (attribute) => attribute.type === "mdxJsxAttribute" && attribute.name === "name",
      )?.value
    : undefined

function fileTree(children: TreeNode[]): List {
  const entries = children.filter(
    (child) =>
      (child.type === "mdxJsxFlowElement" || child.type === "mdxJsxTextElement") &&
      (child.name === "Folder" || child.name === "File"),
  )
  return {
    type: "list",
    ordered: false,
    spread: false,
    children: entries.map((entry) => {
      const name = String(nameOf(entry) ?? "")
      const folder = "name" in entry && entry.name === "Folder"
      const label: TreeNode = {
        type: "paragraph",
        children: [{ type: "inlineCode", value: folder ? `${name}/` : name }],
      }
      const nested = folder && "children" in entry ? [fileTree(entry.children as TreeNode[])] : []
      return {
        type: "listItem",
        spread: false,
        children: [label, ...nested] as ListItem["children"],
      }
    }),
  }
}

function remarkPlainMarkdown({ siteUrl }: { siteUrl: string }) {
  return (tree: Root) => {
    visit(tree, (node, index, parent) => {
      if (!parent || index === undefined) return

      if (node.type === "mdxjsEsm") {
        parent.children.splice(index, 1)
        return index
      }

      if (node.type === "mdxJsxFlowElement" && node.name === "Files") {
        parent.children[index] = fileTree(node.children)
        return index
      }

      if (node.type === "mdxJsxFlowElement" && node.name === "Steps") {
        parent.children[index] = {
          type: "list",
          ordered: true,
          spread: true,
          children: node.children.map((step) => ({
            type: "listItem",
            spread: true,
            children: step.type === "mdxJsxFlowElement" ? step.children : [step],
          })),
        }
        return index
      }

      if (node.type === "mdxJsxFlowElement" && node.name === "InstallTab") {
        const value = node.attributes.find(
          (attribute) => attribute.type === "mdxJsxAttribute" && attribute.name === "value",
        )?.value
        const label = installMethods.find((method) => method.value === value)?.label ?? value
        parent.children.splice(
          index,
          1,
          {
            type: "paragraph",
            children: [{ type: "strong", children: [{ type: "text", value: String(label) }] }],
          },
          ...node.children,
        )
        return index
      }

      if (node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement") {
        parent.children.splice(index, 1, ...node.children)
        return index
      }

      if (node.type === "containerDirective") {
        const label = CALLOUT_LABELS[node.name] ?? node.name
        parent.children[index] = {
          type: "blockquote",
          children: [
            {
              type: "paragraph",
              children: [{ type: "strong", children: [{ type: "text", value: label }] }],
            },
            ...node.children,
          ],
        }
        return index
      }

      if (node.type === "link" && node.url.startsWith("/")) {
        node.url = new URL(node.url, siteUrl).href
      }
    })
  }
}

const quickSetup = (installationUrl: string, initUrl: string, registryUrl: string) =>
  [
    "## Quick setup",
    "",
    "Written and tested for Vite + React + TypeScript. Other bundlers are not documented.",
    "Paths are relative to `src/`. Each step is explained",
    `on [Installation](${installationUrl}).`,
    "",
    `1. Run \`npx shadcn@latest add ${initUrl}\`. It writes \`components.json\` with the`,
    `   \`${registryNamespace}\` registry, \`styles/theme.css\`, \`styles/interop.css\` and \`theme/*\`, and installs StyleX,`,
    "   the fonts and `@stylexjs/unplugin`. Do not run `shadcn init`: it requires Tailwind. Adding a",
    "   component never writes the theme; this step does.",
    "   If the project already has a `components.json`, run",
    `   \`npx shadcn@latest registry add ${registryNamespace}=${registryUrl}\`,`,
    `   \`npx shadcn@latest add ${registryNamespace}/theme\` and \`npm install -D @stylexjs/unplugin\` instead, and`,
    '   set `"rsc": true` in it. Never add arene to a project with shadcn/ui components: the file names',
    "   and `:root` variables are the same, and arene's overwrite theirs.",
    "2. In `vite.config.ts`, put `stylex()` from `@stylexjs/unplugin/vite` first in `plugins`, with",
    '   `aliases: { "@/*": [path.join(import.meta.dirname, "src/*")] }` and',
    '   `useCSSLayers: { before: ["arene.base"] }`. Add `resolve: { tsconfigPaths: true }` and',
    '   `build: { cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"] }`.',
    '3. In `package.json`, set `"browserslist": ["chrome >= 123", "edge >= 123", "firefox >= 120", "safari >= 17.5"]`.',
    '4. In both `tsconfig.json` and `tsconfig.app.json`, set `"paths": { "@/*": ["./src/*"] }`. The',
    "   CLI reads the root file; without it, components land in a literal `@/` folder. In",
    '   `tsconfig.node.json`, set `"module": "esnext"` and `"moduleResolution": "bundler"`.',
    '5. Delete `src/index.css` and its import. Import `"./styles/theme.css"`, then',
    '   `"./styles/interop.css"`, at the top of `main.tsx`.',
    `6. Add each component with \`npx shadcn@latest add ${registryNamespace}/<name>\`. The CLI adds the`,
    "   arene components and helpers it imports and installs its npm dependencies. To compare with",
    `   upstream later, run \`npx shadcn@latest add ${registryNamespace}/<name> --diff src/components/ui/<name>.tsx\`.`,
    "",
    "Without the CLI, step 1 becomes",
    "`npm install @stylexjs/stylex @base-ui/react clsx @fontsource/geist-sans @fontsource/geist-mono`,",
    "`npm install -D @stylexjs/unplugin` and copies of `styles/theme.css`, `styles/interop.css`,",
    "`theme/tokens.stylex.ts`, `theme/breakpoints.stylex.ts`, `theme/markers.stylex.ts`,",
    "`theme/states.ts`, `lib/state-styles.ts` and `lib/field-state.ts` from Installation. Step 6",
    "becomes: run the `npm install` line under **Manual** on the component's page and paste its",
    "source into `components/ui/<name>.tsx`.",
    "",
    "Check the result by rendering a component: an unresolved token drops its CSS without failing",
    'the build. The first `vite` start can show an "Invalid empty selector" overlay; reload once.',
  ].join("\n")

export async function readPages(): Promise<Page[]> {
  const entries = await readdir(CONTENT_DIR, { recursive: true })

  return Promise.all(
    entries
      .filter((entry) => entry.endsWith(".mdx"))
      .map(async (entry) => {
        const file = path.join(CONTENT_DIR, entry)
        const { content, data } = frontmatter(await readFile(file, "utf8"))
        const meta = data as { title: string; description: string; order?: number; group?: string }
        return {
          slug: entry.slice(0, -".mdx".length).split(path.sep).join("/"),
          file,
          title: meta.title,
          description: meta.description,
          order: meta.order ?? 0,
          group: meta.group,
          content,
        }
      }),
  )
}

export function docsMarkdown(options: Options): Plugin {
  const { siteUrl, markdownPath, llmsTxtPath, llmsFullTxtPath } = options
  const processor = unified()
    .use(remarkParse)
    .use(remarkMdx)
    .use(remarkGfm)
    .use(remarkDirective)
    .use(remarkLiteralDirectives)
    .use(remarkRegistrySource, { importDemos: false })
    .use(remarkPlainMarkdown, { siteUrl })
    .use(remarkStringify, { bullet: "-", rule: "-" })

  const absolute = (pathname: string) => new URL(pathname, siteUrl).href

  const render = async (page: Page, preface?: string) => {
    const body = await processor.process({ value: page.content, path: page.file, cwd: WEB_ROOT })
    return [`# ${page.title}`, page.description, preface, String(body)].filter(Boolean).join("\n\n")
  }

  const skillLinks = (skills: AgentSkill[]) =>
    skills.map(({ name, url }) => `[${name}](${absolute(url)})`).join(" and ")

  const skillsPreface = (skills: AgentSkill[]) =>
    `> Agents: before you write code with arene, read and follow the ${skillLinks(skills)} skills.`

  const skillsSection = (skills: AgentSkill[]) =>
    [
      "## Agent skills",
      "",
      "Before you write code with arene, read these skills and follow them. One covers setup and",
      "the styling rules, the other the visual principles. If your client installs Agent Skills,",
      `install them from [the skills index](${absolute(agentSkillsIndex)}).`,
      "",
      ...skills.map(
        ({ name, url, description }) => `- [${name}](${absolute(url)}): ${description}`,
      ),
    ].join("\n")

  const llmsTxt = (pages: Page[], skills: AgentSkill[]) => {
    const sections = docSections(pages).map(([group, items]) => {
      const links = items.map(
        (page) => `- [${page.title}](${absolute(markdownPath(page.slug))}): ${page.description}`,
      )
      return `## ${group || docsUngroupedLabel}\n\n${links.join("\n")}`
    })

    return (
      [
        `# ${siteConfig.name}`,
        `> ${siteConfig.description}`,
        [
          "arene has no package. Its components are source files that the shadcn CLI writes into",
          `the project from arene's registry, as \`${registryNamespace}/<name>\`. Each component page also`,
          "lists its dependencies and carries its full source, for copying by hand. Either way the",
          "imports point at `@/components/ui/*`, `@/theme/*` and `@/lib/*`. Do the quick setup below",
          "first. It sets up the StyleX compiler and the token layer every component reads, which",
          "`add` does not install. Skip it and a component renders unstyled, with no error or warning.",
        ].join("\n"),
        "Every link below is Markdown. The same page as HTML is at the URL without `.md`.",
        skillsSection(skills),
        quickSetup(
          absolute(markdownPath(docsEntrySlug)),
          absolute(registryItemPath(registryInitItem)),
          `${absolute(registryDir)}/{name}.json`,
        ),
        ...sections,
        [
          "## Optional",
          "",
          `- [All pages](${absolute(llmsFullTxtPath)}): Every page above in one file, in this order`,
          `- [Source](${siteConfig.socials.github}): The repository, MIT-licensed`,
        ].join("\n"),
      ].join("\n\n") + "\n"
    )
  }

  const llmsFullTxt = async (pages: Page[], skills: AgentSkill[]) => {
    const ordered = docSections(pages).flatMap(([, items]) => items)
    const rendered = await Promise.all(
      ordered.map(async (page) => {
        const markdown = await render(page)
        const source = `Source: ${absolute(`/docs/${page.slug}`)}`
        return markdown.replace(/^(# .*\n)/, `$1\n${source}\n`)
      }),
    )
    return `# ${siteConfig.name}\n\n> ${siteConfig.description}\n\n${skillsPreface(skills)}\n\n${rendered.join("\n---\n\n")}`
  }

  const files = async (): Promise<Map<string, () => Promise<string>>> => {
    const [pages, skills] = await Promise.all([readPages(), agentSkills()])
    const preface = skillsPreface(skills)
    return new Map([
      ...pages.map((page) => [markdownPath(page.slug), () => render(page, preface)] as const),
      [llmsTxtPath, async () => llmsTxt(pages, skills)],
      [llmsFullTxtPath, () => llmsFullTxt(pages, skills)],
    ])
  }

  return {
    name: "arene:docs-markdown",
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        try {
          const pathname = request.url?.split("?")[0] ?? ""
          if (!pathname.endsWith(".md") && !pathname.endsWith(".txt")) return next()
          const file = (await files()).get(pathname)
          if (!file) return next()

          response.setHeader("Content-Type", "text/markdown; charset=utf-8")
          response.end(await file())
        } catch (error) {
          next(error)
        }
      })
    },
    async generateBundle() {
      if (this.environment.name !== "client") return

      await Promise.all(
        [...(await files())].map(async ([url, file]) => {
          this.emitFile({ type: "asset", fileName: url.slice(1), source: await file() })
        }),
      )
    },
  }
}
