import { readFile } from "node:fs/promises"
import path from "node:path"
import { recordEmbed } from "./embedded-sources"

const ALIASES = [
  ["@ui/base/", "@/components/ui/"],
  ["@ui/theme/", "@/theme/"],
  ["@ui/lib/", "@/lib/"],
  ["@icons/", "@/components/icons/"],
] as const

const REWRITTEN_LANGS = new Set(["ts", "tsx", "js", "jsx"])

function toConsumerSource(code: string) {
  let out = code
  for (const [from, to] of ALIASES) out = out.replaceAll(from, to)
  return out
    .split("\n")
    .filter((line) => !/^\s*(\/\/|\/\*)\s*(oxlint|eslint)-disable/.test(line))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}

const ROOTS = {
  component: {
    dir: "../../packages/ui/src/base",
    suffix: ".tsx",
    title: (name: string) => `components/ui/${name}.tsx`,
  },
  demo: {
    dir: "src/registry/demos",
    suffix: ".tsx",
    title: (name: string) => `components/${name}.tsx`,
  },
  file: {
    dir: "../../packages/ui",
    suffix: "",
    title: (name: string) => name,
  },
} as const

type Kind = keyof typeof ROOTS

const LANGS: Record<string, string> = { css: "css", ts: "ts", tsx: "tsx", js: "js", jsx: "jsx" }

const langOf = (name: string) => LANGS[name.split(".").pop() ?? ""] ?? "tsx"

type Attribute = { type: string; name?: string; value?: unknown }

type Node = {
  type: string
  name?: string
  attributes?: Attribute[]
  children?: Node[]
  lang?: string
  meta?: string
  value?: string
}

type CodeNode = Node & { type: "code"; lang: string; value: string }

const program = (body: unknown[]) => ({ type: "Program", sourceType: "module", body })

function importDefault(local: string, source: string): Node {
  return {
    type: "mdxjsEsm",
    value: `import ${local} from ${JSON.stringify(source)}`,
    data: {
      estree: program([
        {
          type: "ImportDeclaration",
          specifiers: [
            { type: "ImportDefaultSpecifier", local: { type: "Identifier", name: local } },
          ],
          source: { type: "Literal", value: source, raw: JSON.stringify(source) },
        },
      ]),
    },
  } as Node
}

function identifierAttribute(name: string, local: string): Attribute {
  return {
    type: "mdxJsxAttribute",
    name,
    value: {
      type: "mdxJsxAttributeValueExpression",
      value: local,
      data: {
        estree: program([
          { type: "ExpressionStatement", expression: { type: "Identifier", name: local } },
        ]),
      },
    },
  }
}

type File = {
  cwd: string
  path?: string
  data: { _compiler?: { addDependency: (file: string) => void } }
}

type Visitor = (node: Node, parent?: Node) => void

function walk(node: Node, visit: Visitor, parent?: Node) {
  visit(node, parent)
  for (const child of [...(node.children ?? [])]) walk(child, visit, node)
}

function attr(node: Node, name: string) {
  const found = node.attributes?.find(
    (candidate) => candidate.type === "mdxJsxAttribute" && candidate.name === name,
  )
  return typeof found?.value === "string" ? found.value : undefined
}

async function readSource(kind: Kind, name: string, file: File, tag: string) {
  const root = ROOTS[kind]
  const base = path.resolve(file.cwd, root.dir)
  const target = path.resolve(base, `${name}${root.suffix}`)

  if (!target.startsWith(base + path.sep)) {
    throw new Error(`<${tag}> path "${name}" escapes ${path.relative(file.cwd, base)}`)
  }

  file.data._compiler?.addDependency(target)
  if (file.path) recordEmbed(path.resolve(file.cwd, file.path), target)

  try {
    return { value: await readFile(target, "utf8"), defaultTitle: root.title(name) }
  } catch {
    throw new Error(
      `<${tag}> could not resolve "${name}": no such file ${path.relative(file.cwd, target)}`,
    )
  }
}

function clear(node: Node) {
  for (const key of Object.keys(node)) delete (node as Record<string, unknown>)[key]
  return node
}

type Options = {
  importDemos?: boolean
}

export function remarkRegistrySource({ importDemos = true }: Options = {}) {
  return async (mdast: unknown, vfile: unknown) => {
    const tree = mdast as Node
    const file = vfile as File
    const jobs: Promise<void>[] = []
    const demoImports = new Map<string, string>()

    walk(tree, (node, parent) => {
      if (node.type !== "mdxJsxFlowElement" && node.type !== "mdxJsxTextElement") return

      if (node.name === "ComponentSource") {
        const demo = attr(node, "demo")
        const source = attr(node, "file")
        const name = demo ?? source ?? attr(node, "name")
        if (!name) throw new Error("<ComponentSource> needs a `name`, `demo` or `file` attribute")

        const kind: Kind = demo ? "demo" : source ? "file" : "component"

        jobs.push(
          readSource(kind, name, file, "ComponentSource").then(({ value, defaultTitle }) => {
            const replacement: CodeNode = {
              type: "code",
              lang: kind === "file" ? langOf(name) : "tsx",
              meta: `title="${attr(node, "title") ?? defaultTitle}"`,
              value,
            }
            const unwrap = parent?.type === "paragraph" && parent.children?.length === 1
            Object.assign(clear(unwrap ? parent : node), replacement)
          }),
        )
        return
      }

      if (node.name === "ComponentPreview") {
        const name = attr(node, "name")
        if (!name) throw new Error("<ComponentPreview> needs a `name` attribute")

        if (importDemos) {
          let local = demoImports.get(name)
          if (!local) demoImports.set(name, (local = `Demo${demoImports.size}`))
          node.attributes = [...(node.attributes ?? []), identifierAttribute("component", local)]
        }

        jobs.push(
          readSource("demo", name, file, "ComponentPreview").then(({ value }) => {
            node.children = [...(node.children ?? []), { type: "code", lang: "tsx", value }]
          }),
        )
      }
    })

    await Promise.all(jobs)

    if (demoImports.size > 0) {
      const demos = path.resolve(file.cwd, ROOTS.demo.dir)
      const page = file.path && path.dirname(path.resolve(file.cwd, file.path))
      const imports = [...demoImports].map(([name, local]) => {
        const target = path.join(demos, `${name}${ROOTS.demo.suffix}`)
        const relative = page ? path.relative(page, target) : target
        return importDefault(local, page && !relative.startsWith(".") ? `./${relative}` : relative)
      })
      tree.children = [...imports, ...(tree.children ?? [])]
    }

    walk(tree, (node) => {
      if (node.type !== "code" || !node.value || !REWRITTEN_LANGS.has(node.lang ?? "")) return
      node.value = toConsumerSource(node.value)
    })
  }
}
