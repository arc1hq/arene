import { readdir, readFile } from "node:fs/promises"
import path from "node:path"
import { frontmatter } from "fumadocs-core/content/md/frontmatter"
import type { Plugin } from "vite"
import {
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

export type Registry = {
  items: Map<string, RegistryItem>
  components: Map<string, { title: string; description: string; slug: string }>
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

const packageName = (specifier: string) => {
  const parts = specifier.split("/")
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : (parts[0] ?? specifier)
}

const specifiers = (source: string, pattern: RegExp) =>
  [...source.matchAll(pattern)].flatMap((match) => (match[1] ? [match[1]] : []))

const sorted = (values: Iterable<string>) => [...new Set(values)].sort()

const withNewline = (content: string) => `${content.trimEnd()}\n`

async function readJson(file: string) {
  return JSON.parse(await readFile(file, "utf8")) as {
    dependencies?: Record<string, string>
    devDependencies?: Record<string, string>
  }
}

async function versions() {
  const ui = await readJson(path.join(UI_ROOT, "package.json"))
  const root = await readJson(path.join(REPO_ROOT, "package.json"))
  return {
    dependencies: ui.dependencies ?? {},
    devDependencies: root.devDependencies ?? {},
  }
}

async function names(dir: string, suffix: string) {
  return (await readdir(dir))
    .filter((entry) => entry.endsWith(suffix))
    .map((entry) => entry.slice(0, -suffix.length))
    .sort()
}

async function documentedComponents() {
  const components = new Map<string, { title: string; description: string; slug: string }>()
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

type Resolve = {
  pinned: (pkg: string, from: string) => string
  component: (name: string, from: string) => string
  lib: (name: string, from: string) => string
}

function dependenciesOf(source: string, from: string, resolve: Resolve, base: string[] = []) {
  const npm: string[] = []
  const registry = [...base]

  for (const specifier of specifiers(source, SPECIFIER)) {
    if (specifier.startsWith(".")) {
      throw new Error(`${from} imports "${specifier}" relatively; registry files cannot`)
    }
    if (specifier.startsWith("@ui/base/")) {
      registry.push(resolve.component(specifier.slice("@ui/base/".length), from))
    } else if (specifier.startsWith("@ui/lib/")) {
      registry.push(resolve.lib(specifier.slice("@ui/lib/".length), from))
    } else if (specifier.startsWith("@ui/theme/")) {
      continue
    } else if (specifier.startsWith("@ui/") || specifier.startsWith("@icons/")) {
      throw new Error(`${from} imports "${specifier}", which the registry does not publish`)
    } else if (!PEER_DEPENDENCIES.has(packageName(specifier))) {
      npm.push(resolve.pinned(packageName(specifier), from))
    }
  }

  return { dependencies: sorted(npm), registryDependencies: sorted(registry) }
}

async function themeFiles() {
  const modules = await names(THEME_DIR, ".ts")
  const files = [
    ...THEME_STYLESHEETS.map((file) => ({
      source: path.join(UI_ROOT, file),
      target: `styles/${file}`,
    })),
    ...modules.map((name) => ({
      source: path.join(THEME_DIR, `${name}.ts`),
      target: `theme/${name}.ts`,
    })),
  ]

  return Promise.all(
    files.map(async ({ source, target }) => {
      const content = await readFile(source, "utf8")
      return { target, content: withNewline(content), from: path.relative(REPO_ROOT, source) }
    }),
  )
}

function themeDependencies(
  files: Awaited<ReturnType<typeof themeFiles>>,
  pinned: Resolve["pinned"],
) {
  const npm: string[] = []
  for (const file of files) {
    const css = file.target.endsWith(".css")
    for (const specifier of specifiers(file.content, css ? CSS_IMPORT : SPECIFIER)) {
      if (specifier.startsWith("./")) {
        const sibling = `${path.posix.join(path.posix.dirname(file.target), specifier)}.ts`
        if (files.some((candidate) => candidate.target === sibling)) continue
        throw new Error(`${file.from} imports "${specifier}", which the theme item does not ship`)
      }
      npm.push(pinned(packageName(specifier), file.from))
    }
  }
  return sorted(npm)
}

const nextSteps = (installation: string) =>
  [
    "carbon is installed. Four edits are left, and Installation has each one to copy:",
    "  1. vite.config.ts: put stylex() from @stylexjs/unplugin/vite first in plugins,",
    '     with the "@/*" alias and useCSSLayers: { before: ["carbon.base"] }',
    "  2. package.json: set browserslist to the Baseline 2024 floor",
    '  3. tsconfig.json and tsconfig.app.json: map "@/*" to "./src/*". The CLI reads',
    '     tsconfig.json; without it, components land in a literal "@/" folder',
    '  4. main.tsx: import "./styles/theme.css", then "./styles/interop.css",',
    "     and delete src/index.css",
    `See ${installation}`,
  ].join("\n")

const componentsJson = (registryUrl: string) =>
  `${JSON.stringify(
    {
      $schema: CONFIG_SCHEMA,
      style: "carbon",
      rsc: false,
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

export async function buildRegistry(siteUrl: string): Promise<Registry> {
  const { dependencies, devDependencies } = await versions()
  const components = await documentedComponents()
  const libs = new Set(await names(LIB_DIR, ".ts"))
  const items = new Map<string, RegistryItem>()

  const pin = (table: Record<string, string>) => (pkg: string, from: string) => {
    const range = table[pkg]
    if (!range) throw new Error(`${from} imports "${pkg}", which has no version in package.json`)
    return `${pkg}@${range}`
  }

  const resolve: Resolve = {
    pinned: pin(dependencies),
    component: (name, from) => {
      if (!components.has(name)) {
        throw new Error(`${from} imports "@ui/base/${name}", which has no docs page to publish`)
      }
      return at(name)
    },
    lib: (name, from) => {
      if (!libs.has(name)) throw new Error(`${from} imports "@ui/lib/${name}", which is missing`)
      return at(name)
    },
  }

  const add = (item: Omit<RegistryItem, "$schema">) => {
    if (items.has(item.name)) throw new Error(`registry item "${item.name}" is defined twice`)
    items.set(item.name, { $schema: ITEM_SCHEMA, ...item })
  }

  const theme = await themeFiles()
  const themeItemFiles: RegistryFile[] = theme.map(({ target, content }) => ({
    path: `registry/carbon/${target}`,
    type: "registry:file",
    target,
    content,
  }))
  const themeNpm = themeDependencies(theme, resolve.pinned)
  const installation = new URL("/docs/installation", siteUrl).href

  add({
    name: THEME_ITEM,
    type: "registry:item",
    title: "Theme",
    description:
      "The token layer every carbon component reads: theme.css, interop.css, the StyleX token modules and the shared state styles.",
    dependencies: themeNpm,
    files: themeItemFiles,
  })

  add({
    name: registryInitItem,
    type: "registry:item",
    title: "Setup",
    description:
      "Sets up carbon in a Vite + React project: writes components.json with the @carbon registry, installs the StyleX runtime and compiler, and adds the theme.",
    dependencies: themeNpm,
    devDependencies: [pin(devDependencies)("@stylexjs/unplugin", "the setup item")],
    files: [
      {
        path: "registry/carbon/components.json",
        type: "registry:file",
        target: "~/components.json",
        content: componentsJson(`${new URL(registryDir, siteUrl).href}/{name}.json`),
      },
      ...themeItemFiles,
    ],
    docs: nextSteps(installation),
  })

  for (const name of libs) {
    const from = `packages/ui/src/lib/${name}.ts`
    const source = await readFile(path.join(UI_ROOT, "src/lib", `${name}.ts`), "utf8")
    add({
      name,
      type: "registry:lib",
      title: name,
      description: `The ${name}.ts helper that carbon components import from @/lib.`,
      ...dependenciesOf(source, from, resolve),
      files: [
        {
          path: `registry/carbon/lib/${name}.ts`,
          type: "registry:lib",
          target: `@lib/${name}.ts`,
          content: withNewline(toConsumerSource(source)),
        },
      ],
    })
  }

  for (const [name, meta] of components) {
    const from = `packages/ui/src/base/${name}.tsx`
    const source = await readFile(path.join(BASE_DIR, `${name}.tsx`), "utf8")
    add({
      name,
      type: "registry:ui",
      title: meta.title,
      description: meta.description,
      ...dependenciesOf(source, from, resolve, [at(THEME_ITEM)]),
      files: [
        {
          path: `registry/carbon/ui/${name}.tsx`,
          type: "registry:ui",
          target: `@ui/${name}.tsx`,
          content: withNewline(toConsumerSource(source)),
        },
      ],
    })
  }

  return { items, components }
}

export function registryCatalog({ items }: Registry, siteUrl: string) {
  return {
    $schema: REGISTRY_SCHEMA,
    name: siteConfig.name,
    homepage: siteUrl,
    items: [...items.values()].map(({ $schema: _schema, files, ...item }) => ({
      ...item,
      files: files.map(({ content: _content, ...file }) => file),
    })),
  }
}

export function componentsAddedBy({ items, components }: Registry, name: string) {
  const seen = new Set<string>()
  const visit = (current: string) => {
    for (const dependency of items.get(current)?.registryDependencies ?? []) {
      const next = dependency.slice(registryNamespace.length + 1)
      if (seen.has(next)) continue
      seen.add(next)
      visit(next)
    }
  }
  visit(name)
  return [...seen]
    .flatMap((dependency) => {
      const component = components.get(dependency)
      return component ? [{ name: dependency, title: component.title, slug: component.slug }] : []
    })
    .sort((a, b) => a.title.localeCompare(b.title))
}

const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`

async function registryFiles(siteUrl: string) {
  const registry = await buildRegistry(siteUrl)
  return new Map([
    [`${registryDir}/registry.json`, json(registryCatalog(registry, siteUrl))],
    ...[...registry.items].map(([name, item]) => [registryItemPath(name), json(item)] as const),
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
