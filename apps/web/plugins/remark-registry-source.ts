import { readFile } from "node:fs/promises"
import path from "node:path"
import { installationPath, registryNamespace, type InstallMethod } from "../src/config/site"
import { formatReleaseDate } from "../src/lib/changelog"
import { toConsumerSource } from "./consumer-source"
import { clear, walk, type Attribute, type Node } from "./mdx-tree"
import { recordEmbed } from "./embedded-sources"
import { defaultPlaygroundCode, PLAYGROUND_LIB, PLAYGROUNDS_DIR } from "./playground-source"
import {
  buildRegistry,
  componentSourcePath,
  componentsAddedBy,
  libSourcePath,
  type Registry,
  type RegistryItem,
} from "./registry"

const REWRITTEN_LANGS = new Set(["ts", "tsx", "js", "jsx"])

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

const INSTALL_SOURCES: Partial<Record<RegistryItem["type"], (name: string) => string>> = {
  "registry:ui": componentSourcePath,
  "registry:lib": libSourcePath,
}

export const TOOLING_SOURCES = {
  "scripts/stylex-lint.mjs": "../../scripts/stylex-lint.mjs",
  "apps/web/plugins/stylex-token-check.ts": "plugins/stylex-token-check.ts",
  ".oxlintrc.json": "../../.oxlintrc.json",
} as const

function isToolingSource(name: string): name is keyof typeof TOOLING_SOURCES {
  return Object.hasOwn(TOOLING_SOURCES, name)
}

const LANGS: Record<string, string> = {
  css: "css",
  ts: "ts",
  tsx: "tsx",
  js: "js",
  jsx: "jsx",
  mjs: "js",
  json: "json",
}

const langOf = (name: string) => LANGS[name.split(".").pop() ?? ""] ?? "tsx"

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
  }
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
  data: { [key: string]: unknown; _compiler?: { addDependency: (file: string) => void } }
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
  const tooling = kind === "file" && isToolingSource(name) ? TOOLING_SOURCES[name] : undefined
  const target = tooling
    ? path.resolve(file.cwd, tooling)
    : path.resolve(base, `${name}${root.suffix}`)

  if (!tooling && !target.startsWith(base + path.sep)) {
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

const text = (value: string): Node => ({ type: "text", value })

const link = (url: string, label: string): Node => ({ type: "link", url, children: [text(label)] })

const time = (date: string): Node => ({
  type: "mdxJsxTextElement",
  name: "time",
  attributes: [{ type: "mdxJsxAttribute", name: "dateTime", value: date }],
  children: [text(formatReleaseDate(date))],
})

function listed(nodes: Node[]) {
  return nodes.flatMap((node, index) => {
    if (index === 0) return [node]
    return [text(index === nodes.length - 1 ? " and " : ", "), node]
  })
}

const tab = (value: InstallMethod, children: Node[]): Node => ({
  type: "mdxJsxFlowElement",
  name: "InstallTab",
  attributes: [{ type: "mdxJsxAttribute", name: "value", value }],
  children,
})

const unpinned = (dependency: string) => dependency.replace(/(?<=.)@[^@]*$/, "")

function manualPackages(nodes: Node[]): string[] {
  for (const node of nodes) {
    if (node.type === "code" && node.value?.startsWith("npm install ")) {
      return node.value
        .slice("npm install ".length)
        .split(/\s+/)
        .filter((word) => word && !word.startsWith("-"))
    }
    const nested = manualPackages(node.children ?? [])
    if (nested.length > 0) return nested
  }
  return []
}

function assertManualDependencies(
  name: string,
  source: string,
  dependencies: string[],
  manual: Node[],
) {
  const expected = new Set(dependencies.map(unpinned))
  const listedPackages = new Set(manualPackages(manual))
  const missing = [...expected].filter((pkg) => !listedPackages.has(pkg))
  const extra = [...listedPackages].filter((pkg) => !expected.has(pkg))
  if (missing.length === 0 && extra.length === 0) return

  const problems = [
    missing.length > 0 && `missing ${missing.join(", ")}`,
    extra.length > 0 && `extra ${extra.join(", ")}`,
  ].filter(Boolean)
  throw new Error(
    `<ComponentInstall name="${name}">: the manual npm install fence disagrees with ${path.basename(source)}'s imports (${problems.join("; ")})`,
  )
}

function adoptHeading(node: Node, parent: Node | undefined) {
  const siblings = parent?.children ?? []
  const index = siblings.indexOf(node)
  const previous = siblings[index - 1]
  if (!parent || previous?.type !== "heading" || previous.depth !== 2) return
  siblings.splice(index - 1, 1)
  node.children = [
    { type: "mdxJsxFlowElement", name: "InstallHeading", attributes: [], children: [previous] },
    ...(node.children ?? []),
  ]
}

function expandInstall(node: Node, registry: Registry, file: File) {
  const name = attr(node, "name")
  if (!name) throw new Error("<ComponentInstall> needs a `name` attribute")

  const item = registry.items.get(name)
  const sourceOf = item && INSTALL_SOURCES[item.type]
  if (!sourceOf) {
    throw new Error(`<ComponentInstall> "${name}" is not a published registry component or lib`)
  }

  const manual = node.children ?? []
  const source = sourceOf(name)
  assertManualDependencies(name, source, item.dependencies ?? [], manual)

  const added = componentsAddedBy(registry, name)
  const sources = [source, ...added.map((dependency) => componentSourcePath(dependency.name))]
  for (const embedded of sources) {
    file.data._compiler?.addDependency(embedded)
    if (file.path) recordEmbed(path.resolve(file.cwd, file.path), embedded)
  }

  const links = added.map((component) => link(`/docs/${component.slug}`, component.title))
  const updated = item.meta?.updated
  const note: Node = {
    type: "paragraph",
    children: [
      text("Needs the "),
      link(installationPath, "arene setup"),
      text(" first."),
      ...(links.length > 0 ? [text(" Also adds "), ...listed(links), text(".")] : []),
      ...(updated ? [text(" Updated "), time(updated), text(".")] : []),
    ],
  }

  node.name = "InstallTabs"
  node.attributes = []
  node.children = [
    tab("command", [
      { type: "code", lang: "bash", value: `npx shadcn@latest add ${registryNamespace}/${name}` },
      note,
    ]),
    tab("manual", manual),
  ]
}

type Options = {
  importDemos?: boolean
}

export function remarkRegistrySource({ importDemos = true }: Options = {}) {
  return async (tree: Node, file: File) => {
    const jobs: Promise<void>[] = []
    const demoImports = new Map<string, string>()
    const playgroundImports = new Map<string, { component: string; definition: string }>()
    const installs: { node: Node; parent?: Node }[] = []

    walk(tree, (node, parent) => {
      if (node.type !== "mdxJsxFlowElement" && node.type !== "mdxJsxTextElement") return

      if (node.name === "ComponentInstall" || node.name === "InstallTabs") {
        installs.push({ node, parent })
        return
      }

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

      if (node.name === "ComponentPlayground") {
        const name = attr(node, "name")
        if (!name) throw new Error("<ComponentPlayground> needs a `name` attribute")

        if (importDemos) {
          const index = playgroundImports.size
          const locals = playgroundImports.get(name) ?? {
            component: `Playground${index}`,
            definition: `PlaygroundControls${index}`,
          }
          playgroundImports.set(name, locals)
          node.attributes = [
            ...(node.attributes ?? []),
            identifierAttribute("component", locals.component),
            identifierAttribute("definition", locals.definition),
          ]
        }

        const directory = path.resolve(file.cwd, PLAYGROUNDS_DIR)
        for (const target of [
          path.join(directory, `${name}.tsx`),
          path.join(directory, `${name}.controls.ts`),
          path.resolve(file.cwd, PLAYGROUND_LIB),
        ]) {
          file.data._compiler?.addDependency(target)
          if (file.path) recordEmbed(path.resolve(file.cwd, file.path), target)
        }

        jobs.push(
          defaultPlaygroundCode(file.cwd, name).then((value) => {
            node.children = [...(node.children ?? []), { type: "code", lang: "tsx", value }]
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

    const expansions = installs.filter(({ node }) => node.name === "ComponentInstall")
    if (expansions.length > 0) {
      const registry = await buildRegistry()
      for (const { node } of expansions) expandInstall(node, registry, file)
    }
    for (const { node, parent } of installs) adoptHeading(node, parent)

    const page = file.path && path.dirname(path.resolve(file.cwd, file.path))
    const importFrom = (local: string, dir: string, source: string) => {
      const target = path.join(path.resolve(file.cwd, dir), source)
      const relative = page ? path.relative(page, target) : target
      return importDefault(local, page && !relative.startsWith(".") ? `./${relative}` : relative)
    }
    tree.children = [
      ...[...demoImports].map(([name, local]) =>
        importFrom(local, ROOTS.demo.dir, `${name}${ROOTS.demo.suffix}`),
      ),
      ...(playgroundImports.size > 0
        ? [importFrom("ComponentPlayground", "src/components", "component-playground.tsx")]
        : []),
      ...[...playgroundImports].flatMap(([name, locals]) => [
        importFrom(locals.component, PLAYGROUNDS_DIR, `${name}.tsx`),
        importFrom(locals.definition, PLAYGROUNDS_DIR, `${name}.controls.ts`),
      ]),
      ...(tree.children ?? []),
    ]

    walk(tree, (node) => {
      if (node.type !== "code" || !node.value || !REWRITTEN_LANGS.has(node.lang ?? "")) return
      node.value = toConsumerSource(node.value)
    })
  }
}
