import { readdir, readFile } from "node:fs/promises"
import path from "node:path"
import { frontmatter } from "fumadocs-core/content/md/frontmatter"
import type { Plugin } from "vite"
import {
  installationPath,
  registryDir,
  registryInitItem,
  registryItemPath,
  registryNamespace,
  siteConfig,
} from "../src/config/site"
import { toConsumerSource } from "./consumer-source"

type FileType = "registry:ui" | "registry:lib" | "registry:file"

type RegistryFile = { path: string; type: FileType; target: string; content: string }

export type RegistryItem = {
  $schema: string
  name: string
  type: "registry:ui" | "registry:lib" | "registry:item"
  title: string
  description: string
  dependencies?: string[]
  devDependencies?: string[]
  registryDependencies?: string[]
  files: RegistryFile[]
  docs?: string
}

type Component = { title: string; description: string; slug: string }

export type Registry = {
  items: Map<string, RegistryItem>
  components: Map<string, Component>
  compiler: string
}

const REPO_ROOT = path.resolve(import.meta.dirname, "../../..")
const UI_ROOT = path.join(REPO_ROOT, "packages/ui")
const BASE_DIR = path.join(UI_ROOT, "src/base")
const LIB_DIR = path.join(UI_ROOT, "src/lib")
const THEME_DIR = path.join(UI_ROOT, "src/theme")
const COMPONENT_DOCS = path.resolve(import.meta.dirname, "../content/docs/components")

const ITEM_SCHEMA = "https://ui.shadcn.com/schema/registry-item.json"
const REGISTRY_SCHEMA = "https://ui.shadcn.com/schema/registry.json"
const CONFIG_SCHEMA = "https://ui.shadcn.com/schema.json"

const THEME_ITEM = "theme"
const THEME_STYLESHEETS = ["theme.css", "interop.css"]
const PEER_DEPENDENCIES = new Set(["react", "react-dom"])

const SPECIFIER = /(?:^|\n)\s*(?:import|export)\s(?:[^"';]*?\sfrom\s*)?["']([^"']+)["']/g
const CSS_IMPORT = /@import\s+["']([^"']+)["']/g

const at = (name: string) => `${registryNamespace}/${name}`

const unqualified = (dependency: string) => dependency.slice(registryNamespace.length + 1)

const packageName = (specifier: string) => {
  const parts = specifier.split("/")
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : (parts[0] ?? specifier)
}

const specifiers = (source: string, pattern: RegExp) =>
  [...source.matchAll(pattern)].flatMap((match) => (match[1] ? [match[1]] : []))

const sorted = (values: Iterable<string>) => [...new Set(values)].sort()

const withNewline = (content: string) => `${content.trimEnd()}\n`

const relative = (file: string) => path.relative(REPO_ROOT, file)

async function readJson(file: string) {
  return JSON.parse(await readFile(file, "utf8")) as {
    dependencies?: Record<string, string>
    devDependencies?: Record<string, string>
  }
}

async function names(dir: string, suffix: string) {
  return (await readdir(dir))
    .filter((entry) => entry.endsWith(suffix))
    .map((entry) => entry.slice(0, -suffix.length))
    .sort()
}

async function documentedComponents() {
  const components = new Map<string, Component>()
  const base = new Set(await names(BASE_DIR, ".tsx"))

  for (const name of await names(COMPONENT_DOCS, ".mdx")) {
    if (!base.has(name)) continue
    const { data } = frontmatter(await readFile(path.join(COMPONENT_DOCS, `${name}.mdx`), "utf8"))
    const meta = data as { title: string; description: string }
    components.set(name, {
      title: meta.title,
      description: meta.description,
      slug: `components/${name}`,
    })
  }

  return components
}

type Versions = Record<string, string>

function pinned(versions: Versions, pkg: string, from: string) {
  const range = versions[pkg]
  if (!range) throw new Error(`${from} imports "${pkg}", which has no version in package.json`)
  return `${pkg}@${range}`
}

type Published = { components: Map<string, Component>; libs: Set<string> }

function dependenciesOf(source: string, from: string, versions: Versions, published: Published) {
  const npm: string[] = []
  const registry: string[] = []

  for (const specifier of specifiers(source, SPECIFIER)) {
    if (specifier.startsWith(".")) {
      throw new Error(`${from} imports "${specifier}" relatively; registry files cannot`)
    }
    if (specifier.startsWith("@ui/theme/")) continue

    const [, kind, name] = /^@ui\/(base|lib)\/(.+)$/.exec(specifier) ?? []
    if (kind && name) {
      const known = kind === "base" ? published.components.has(name) : published.libs.has(name)
      if (!known) throw new Error(`${from} imports "${specifier}", which is not published`)
      registry.push(at(name))
    } else if (specifier.startsWith("@ui/") || specifier.startsWith("@icons/")) {
      throw new Error(`${from} imports "${specifier}", which the registry does not publish`)
    } else if (!PEER_DEPENDENCIES.has(packageName(specifier))) {
      npm.push(pinned(versions, packageName(specifier), from))
    }
  }

  return { dependencies: sorted(npm), registryDependencies: sorted(registry) }
}

async function themeFiles(versions: Versions) {
  const sources = [
    ...THEME_STYLESHEETS.map((file) => [path.join(UI_ROOT, file), `styles/${file}`] as const),
    ...(await names(THEME_DIR, ".ts")).map(
      (name) => [path.join(THEME_DIR, `${name}.ts`), `theme/${name}.ts`] as const,
    ),
  ]
  const targets = new Set<string>(sources.map(([, target]) => target))

  const read = await Promise.all(
    sources.map(async ([source, target]) => {
      const raw = await readFile(source, "utf8")
      const css = target.endsWith(".css")
      const from = relative(source)
      const npm = specifiers(raw, css ? CSS_IMPORT : SPECIFIER).flatMap((specifier) => {
        if (!specifier.startsWith("./")) return [pinned(versions, packageName(specifier), from)]
        const sibling = `${path.posix.join(path.posix.dirname(target), specifier)}.ts`
        if (targets.has(sibling)) return []
        throw new Error(`${from} imports "${specifier}", which the theme item does not ship`)
      })
      const file: RegistryFile = {
        path: `registry/carbon/${target}`,
        type: "registry:file",
        target,
        content: withNewline(css ? raw : toConsumerSource(raw)),
      }
      return { file, npm }
    }),
  )

  return {
    files: read.map(({ file }) => file),
    dependencies: sorted(read.flatMap(({ npm }) => npm)),
  }
}

export async function buildRegistry(): Promise<Registry> {
  const ui = await readJson(path.join(UI_ROOT, "package.json"))
  const root = await readJson(path.join(REPO_ROOT, "package.json"))
  const versions = ui.dependencies ?? {}
  const published = {
    components: await documentedComponents(),
    libs: new Set(await names(LIB_DIR, ".ts")),
  }
  const items = new Map<string, RegistryItem>()

  const add = (item: Omit<RegistryItem, "$schema">) => {
    if (items.has(item.name)) throw new Error(`registry item "${item.name}" is defined twice`)
    items.set(item.name, { $schema: ITEM_SCHEMA, ...item })
  }

  const theme = await themeFiles(versions)
  add({
    name: THEME_ITEM,
    type: "registry:item",
    title: "Theme",
    description:
      "The token layer every carbon component reads: theme.css, interop.css, the StyleX token modules and the shared state styles.",
    dependencies: theme.dependencies,
    files: theme.files,
  })

  const sourceItem = async (
    name: string,
    file: string,
    meta: Pick<RegistryItem, "type" | "title" | "description">,
    target: string,
  ) => {
    const source = await readFile(file, "utf8")
    add({
      name,
      ...meta,
      ...dependenciesOf(source, relative(file), versions, published),
      files: [
        {
          path: `registry/carbon/${target.slice(1)}`,
          type: meta.type === "registry:lib" ? "registry:lib" : "registry:ui",
          target,
          content: withNewline(toConsumerSource(source)),
        },
      ],
    })
  }

  for (const name of published.libs) {
    await sourceItem(
      name,
      libSourcePath(name),
      {
        type: "registry:lib",
        title: name,
        description: `The ${name}.ts helper that carbon components import from @/lib.`,
      },
      `@lib/${name}.ts`,
    )
  }

  for (const [name, { title, description }] of published.components) {
    await sourceItem(
      name,
      componentSourcePath(name),
      { type: "registry:ui", title, description },
      `@ui/${name}.tsx`,
    )
  }

  return {
    items,
    components: published.components,
    compiler: pinned(root.devDependencies ?? {}, "@stylexjs/unplugin", "package.json"),
  }
}

const componentsJson = (registryUrl: string) =>
  `${JSON.stringify(
    {
      $schema: CONFIG_SCHEMA,
      style: "carbon",
      rsc: true,
      tsx: true,
      tailwind: { config: "", css: "", baseColor: "", cssVariables: true },
      aliases: {
        components: "@/components",
        ui: "@/components/ui",
        lib: "@/lib",
        utils: "@/lib/utils",
        hooks: "@/hooks",
      },
      registries: { [registryNamespace]: registryUrl },
    },
    null,
    2,
  )}\n`

export function setupItem({ items, compiler }: Registry, siteUrl: string): RegistryItem {
  const theme = items.get(THEME_ITEM)
  if (!theme) throw new Error(`the registry has no "${THEME_ITEM}" item`)
  const origin = new URL(siteUrl).origin

  return {
    $schema: ITEM_SCHEMA,
    name: registryInitItem,
    type: "registry:item",
    title: "Setup",
    description:
      "Sets up carbon in a Vite + React project: writes components.json with the @carbon registry, installs the StyleX runtime and compiler, and adds the theme.",
    dependencies: theme.dependencies,
    devDependencies: [compiler],
    files: [
      {
        path: "registry/carbon/components.json",
        type: "registry:file",
        target: "~/components.json",
        content: componentsJson(`${origin}${registryDir}/{name}.json`),
      },
      ...theme.files,
    ],
    docs: `carbon is set up. Finish with the edits under Installation: ${origin}${installationPath}`,
  }
}

export function registryCatalog(items: RegistryItem[], siteUrl: string) {
  return {
    $schema: REGISTRY_SCHEMA,
    name: siteConfig.name,
    homepage: new URL(siteUrl).origin,
    items: items.map(({ $schema: _schema, files, ...item }) => ({
      ...item,
      files: files.map(({ content: _content, ...file }) => file),
    })),
  }
}

export function componentsAddedBy({ items, components }: Registry, name: string) {
  const seen = new Set<string>()
  const visit = (current: string) => {
    for (const dependency of items.get(current)?.registryDependencies ?? []) {
      const next = unqualified(dependency)
      if (seen.has(next)) continue
      seen.add(next)
      visit(next)
    }
  }
  visit(name)
  return [...seen]
    .flatMap((dependency) => {
      const component = components.get(dependency)
      return component ? [{ name: dependency, ...component }] : []
    })
    .sort((a, b) => a.title.localeCompare(b.title))
}

export const componentSourcePath = (name: string) => path.join(BASE_DIR, `${name}.tsx`)

export const libSourcePath = (name: string) => path.join(LIB_DIR, `${name}.ts`)

const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`

async function registryFiles(siteUrl: string) {
  const registry = await buildRegistry()
  const items = [setupItem(registry, siteUrl), ...registry.items.values()]
  return new Map([
    [`${registryDir}/registry.json`, json(registryCatalog(items, siteUrl))],
    ...items.map((item) => [registryItemPath(item.name), json(item)] as const),
  ])
}

export function carbonRegistry({ siteUrl }: { siteUrl: string }): Plugin {
  return {
    name: "carbon:registry",
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const pathname = request.url?.split("?")[0] ?? ""
        if (!pathname.startsWith(`${registryDir}/`) || !pathname.endsWith(".json")) return next()
        try {
          const origin = `http://${request.headers.host ?? "localhost"}`
          const file = (await registryFiles(origin)).get(pathname)
          if (!file) return next()
          response.setHeader("Content-Type", "application/json; charset=utf-8")
          response.end(file)
        } catch (error) {
          next(error)
        }
      })
    },
    async generateBundle() {
      if (this.environment.name !== "client") return
      for (const [url, source] of await registryFiles(siteUrl)) {
        this.emitFile({ type: "asset", fileName: url.slice(1), source })
      }
    },
  }
}
