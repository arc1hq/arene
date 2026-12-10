import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { existsSync } from "node:fs"
import { readFile } from "node:fs/promises"
import path from "node:path"
import { test } from "node:test"
import remarkMdx from "remark-mdx"
import remarkParse from "remark-parse"
import { rawConfigSchema, registryItemSchema, registrySchema } from "shadcn/schema"
import { unified } from "unified"
import { visit } from "unist-util-visit"
import { designTokens } from "../plugins/design-tokens.ts"
import {
  buildRegistry,
  componentSourcePath,
  componentsAddedBy,
  libSourcePath,
  registryCatalog,
  servedItems,
  setupItem,
} from "../plugins/registry.ts"
import { remarkRegistrySource } from "../plugins/remark-registry-source.ts"

type Item = ReturnType<typeof setupItem>

const SITE = "https://www.arene.style"
const WEB_ROOT = path.resolve(import.meta.dirname, "..")

const registry = await buildRegistry()
const init = setupItem(registry, SITE)
const items = [...registry.items.values()]
const served = servedItems(registry, SITE)

const item = (name: string) => {
  const found = registry.items.get(name)
  assert.ok(found, `missing item ${name}`)
  return found
}
const local = (dependency: string) => dependency.replace(/^@arene\//, "")
const unpinned = (dependency: string) => dependency.replace(/(?<=.)@[^@]*$/, "")

const readPackage = async (file: string) =>
  JSON.parse(await readFile(new URL(file, import.meta.url), "utf8")) as {
    dependencies?: Record<string, string>
    devDependencies?: Record<string, string>
  }

const parsed = (name: string, result: { success: boolean; error?: { message: string } }) =>
  assert.ok(result.success, `${name} fails the schema: ${result.error?.message}`)

const componentsJson = (value: Item) => {
  const file = value.files.find((candidate) => candidate.target === "~/components.json")
  assert.ok(file, "init has no components.json")
  return JSON.parse(file.content) as Record<string, unknown> & {
    rsc?: boolean
    registries?: Record<string, string>
  }
}

test("every served item parses with shadcn's item schema", () => {
  for (const value of served) parsed(value.name, registryItemSchema.safeParse(value))
})

test("the served items are init followed by every registry item", () => {
  assert.deepEqual(served[0], init)
  assert.deepEqual(
    served.slice(1).map((value) => value.name),
    items.map((value) => value.name),
  )
})

const committed = (file: string) =>
  execFileSync("git", ["log", "-1", "--format=%cs", "--", file], {
    cwd: WEB_ROOT,
    encoding: "utf8",
  }).trim() || undefined

test("meta.updated is the last commit date of each item's source file", () => {
  for (const value of items) {
    const source =
      value.type === "registry:ui"
        ? componentSourcePath(value.name)
        : value.type === "registry:lib"
          ? libSourcePath(value.name)
          : undefined
    if (!source) continue
    assert.equal(value.meta?.updated, committed(source), value.name)
  }
  assert.match(item("button").meta?.updated ?? "", /^\d{4}-\d{2}-\d{2}$/)
  assert.ok(item("theme").meta?.updated, "theme has no date")
  assert.deepEqual(init.meta, item("theme").meta)
})

test("documented components and libs point docs at their page's Markdown twin", () => {
  for (const value of served) {
    const pageSlug =
      value.type === "registry:ui"
        ? `components/${value.name}`
        : value.type === "registry:lib" &&
            existsSync(path.join(WEB_ROOT, `content/docs/utilities/${value.name}.mdx`))
          ? `utilities/${value.name}`
          : undefined
    if (value.type === "registry:lib" && !pageSlug) {
      assert.equal(value.docs, undefined, value.name)
      continue
    }
    if (!pageSlug) continue
    const url = `${SITE}/docs/${pageSlug}.md`
    assert.ok(value.docs?.endsWith(` docs: ${url}`), `${value.name}: ${value.docs}`)
    assert.ok(existsSync(path.join(WEB_ROOT, `content/docs/${pageSlug}.mdx`)), pageSlug)
  }
  const shimmer = served.find((value) => value.name === "shimmer")
  assert.ok(shimmer?.docs?.endsWith(`${SITE}/docs/utilities/shimmer.md`), shimmer?.docs)
  const lint = served.find((value) => value.name === "lint")
  assert.ok(lint?.docs?.endsWith(`${SITE}/docs/styling.md`), lint?.docs)
  assert.ok(existsSync(path.join(WEB_ROOT, "content/docs/styling.mdx")))
})

test("the lint item writes the repo's lint plugin and an oxlint config that loads it", async () => {
  const lint = item("lint")
  const root = await readPackage("../../../package.json")
  assert.equal(lint.type, "registry:item")
  assert.deepEqual(
    lint.devDependencies,
    ["oxlint", "@stylexjs/eslint-plugin"].map((pkg) => `${pkg}@${root.devDependencies?.[pkg]}`),
  )

  const byTarget = new Map(lint.files.map((file) => [file.target, file]))
  assert.deepEqual([...byTarget.keys()].sort(), ["~/.oxlintrc.json", "~/scripts/stylex-lint.mjs"])

  const plugin = byTarget.get("~/scripts/stylex-lint.mjs")
  const source = await readFile(
    new URL("../../../scripts/stylex-lint.mjs", import.meta.url),
    "utf8",
  )
  assert.equal(plugin?.content.trimEnd(), source.trimEnd())

  const config = JSON.parse(byTarget.get("~/.oxlintrc.json")?.content ?? "{}") as {
    jsPlugins: { name: string; specifier: string }[]
    rules: Record<string, string>
  }
  assert.ok(config.jsPlugins.some(({ specifier }) => specifier === "./scripts/stylex-lint.mjs"))
  assert.ok(config.jsPlugins.some(({ specifier }) => specifier === "@stylexjs/eslint-plugin"))
  assert.equal(config.rules["arene/font-size-leading"], "error")
  for (const rule of Object.keys(config.rules)) {
    assert.ok(
      config.jsPlugins.some(({ name }) => rule.startsWith(`${name}/`)),
      `${rule} belongs to no shipped plugin`,
    )
  }
})

test("tokens.json is DTCG: typed groups, oklch colours with both modes, no CSS strings", async () => {
  const tokens = (await designTokens()) as unknown as Record<
    string,
    Record<string, { $value: unknown; $extensions?: Record<string, { modes: unknown }> }> & {
      $type: string
    }
  >
  const themeSource = await readFile(
    new URL("../../../packages/ui/src/theme/tokens.stylex.ts", import.meta.url),
    "utf8",
  )
  const colorBlock = /export const color = stylex\.defineVars\(\{([\s\S]*?)\n\}\)/.exec(
    themeSource,
  )?.[1]
  const colorNames = [...(colorBlock ?? "").matchAll(/^ {2}(\w+):/gm)].map(([, name]) => name)
  assert.ok(colorNames.length > 10, "could not read the colour names")

  const entries = (group: string) =>
    Object.entries(tokens[group] ?? {}).filter(([name]) => !name.startsWith("$")) as [
      string,
      { $value: unknown; $extensions?: Record<string, { modes: unknown }> },
    ][]

  assert.deepEqual(
    entries("color").map(([name]) => name),
    colorNames.filter((name) => name !== "current"),
  )
  type Color = { colorSpace: string; components: number[]; alpha?: number }
  const isColor = (value: unknown) => {
    const color = value as Color
    assert.ok(["oklch", "srgb"].includes(color.colorSpace), JSON.stringify(value))
    assert.equal(color.components.length, 3)
    assert.ok(color.components.every((component) => typeof component === "number"))
    if (color.colorSpace === "oklch") {
      const [lightness = -1] = color.components
      assert.ok(lightness >= 0 && lightness <= 1, JSON.stringify(value))
    }
    if (color.alpha !== undefined) assert.ok(color.alpha >= 0 && color.alpha <= 1)
    return color
  }
  const modes = (name: string) => {
    const token = tokens.color?.[name]
    const pair = token?.$extensions?.["style.arene"]?.modes as Record<string, unknown> | undefined
    assert.ok(pair, `${name} has no modes`)
    const { light, dark } = pair
    assert.deepEqual(token?.$value, light, name)
    return { light: isColor(light), dark: isColor(dark) }
  }
  for (const [name] of entries("color")) modes(name)

  const destructive = modes("destructive")
  const tinted = modes("destructiveBg")
  assert.deepEqual(tinted.light.components, destructive.light.components)
  assert.deepEqual(tinted.dark.components, destructive.dark.components)
  assert.ok((tinted.light.alpha ?? 1) < 1)

  assert.equal(tokens.color?.$type, "color")
  for (const group of ["radius", "space", "text"]) {
    assert.equal(tokens[group]?.$type, "dimension")
    for (const [name, { $value }] of entries(group)) {
      const { value, unit } = $value as { value: number; unit: string }
      assert.ok(typeof value === "number" && ["px", "rem"].includes(unit), `${group}.${name}`)
    }
  }
  assert.equal(tokens.leading?.$type, "number")
  for (const [name, { $value }] of entries("leading")) {
    assert.equal(typeof $value, "number", `leading.${name}`)
  }
  assert.equal(tokens.duration?.$type, "duration")
  for (const [name, { $value }] of entries("duration")) {
    assert.ok(["ms", "s"].includes(($value as { unit: string }).unit), `duration.${name}`)
  }
  assert.equal(tokens.ease?.$type, "cubicBezier")
  for (const [name, { $value }] of entries("ease")) {
    const points = $value as number[]
    assert.equal(points.length, 4, `ease.${name}`)
    assert.ok(points[0]! >= 0 && points[0]! <= 1 && points[2]! >= 0 && points[2]! <= 1)
  }
})

test("the catalog parses with shadcn's registry schema and carries no file content", () => {
  const catalog = registryCatalog(served, SITE)
  parsed("registry.json", registrySchema.safeParse(catalog))
  assert.equal(catalog.homepage, SITE)
  assert.deepEqual(
    catalog.items.map((entry) => entry.name),
    served.map((value) => value.name),
  )
  for (const entry of catalog.items) {
    for (const file of entry.files) assert.ok(!("content" in file), `${entry.name}: ${file.path}`)
  }
})

test("no item carries fields the CLI turns into Tailwind", () => {
  for (const value of served) {
    for (const field of ["cssVars", "css", "tailwind"]) {
      assert.ok(!(field in value), `${value.name} has ${field}`)
    }
  }
})

test("registry dependencies name existing items and form no cycle", () => {
  for (const value of items) {
    for (const dependency of value.registryDependencies ?? []) {
      assert.match(dependency, /^@arene\/[a-z0-9-]+$/, `${value.name}: ${dependency}`)
      assert.ok(registry.items.has(local(dependency)), `${value.name}: ${dependency}`)
    }
  }

  const done = new Set<string>()
  const walk = (name: string, trail: string[]) => {
    assert.ok(!trail.includes(name), `cycle: ${[...trail, name].join(" -> ")}`)
    if (done.has(name)) return
    for (const dependency of item(name).registryDependencies ?? []) {
      walk(local(dependency), [...trail, name])
    }
    done.add(name)
  }
  for (const value of items) walk(value.name, [])
})

test("no component depends on the theme, so add --overwrite never reverts token edits", () => {
  const components = items.filter((entry) => entry.type === "registry:ui")
  assert.ok(components.length > 0)
  for (const value of components) {
    assert.ok(!value.registryDependencies?.includes("@arene/theme"), value.name)
  }
  assert.ok(!init.registryDependencies?.includes("@arene/theme"))
})

test("init ships the theme files byte for byte, so adding the theme after it is a no-op", () => {
  const theme = item("theme")
  for (const file of theme.files) {
    const twin = init.files.find((candidate) => candidate.path === file.path)
    assert.ok(twin, `init is missing ${file.path}`)
    assert.equal(twin.target, file.target)
    assert.equal(twin.type, file.type)
    assert.equal(twin.content, file.content)
  }
  assert.equal(init.files.length, theme.files.length + 1)
  assert.deepEqual(init.dependencies, theme.dependencies)
})

test("init writes a valid components.json with rsc on and the @arene registry URL", () => {
  const config = componentsJson(init)
  parsed("components.json", rawConfigSchema.safeParse(config))
  assert.equal(config.rsc, true)
  assert.deepEqual(config.registries, { "@arene": `${SITE}/r/{name}.json` })
})

test("init's registry URL and docs use the site origin, whatever path the URL carries", () => {
  const nested = setupItem(registry, `${SITE}/docs/components/button`)
  assert.deepEqual(componentsJson(nested).registries, componentsJson(init).registries)
  assert.equal(nested.docs, init.docs)
  assert.ok(init.docs?.endsWith(`${SITE}/docs/installation`), init.docs)
})

test("every file is universal or aliased, never a path the CLI has to guess", () => {
  for (const value of served) {
    for (const file of value.files) {
      const target = file.target ?? ""
      const universal = value.type === "registry:item"
      assert.ok(
        universal
          ? file.type === "registry:file" && target.length > 0 && !target.startsWith("~/src/")
          : /^@(ui|lib)\//.test(target),
        `${value.name}: ${file.type} -> ${target}`,
      )
    }
  }
})

test("shipped sources reference arene only through consumer aliases the registry provides", () => {
  const themeTargets = new Set(item("theme").files.map((file) => file.target))
  const aliased = /["'](@\/[^"']+)["']/g

  for (const value of items) {
    const content = value.files.map((file) => file.content).join("\n")
    assert.ok(!/["']@(ui|icons)\//.test(content), `${value.name} ships a repo alias`)

    const referenced = new Set<string>()
    for (const [, specifier = ""] of content.matchAll(aliased)) {
      const shipped = /^@\/(?:lib|components\/ui)\/([a-z0-9-]+)$/.exec(specifier)?.[1]
      const theme = /^@\/theme\/([a-z0-9.-]+)$/.exec(specifier)?.[1]
      if (shipped) {
        referenced.add(`@arene/${shipped}`)
      } else if (theme) {
        assert.ok(themeTargets.has(`theme/${theme}.ts`), `${value.name}: ${specifier}`)
      } else {
        assert.fail(`${value.name} references ${specifier}, which no item ships`)
      }
    }

    if (value.type === "registry:item") continue
    assert.deepEqual(
      [...referenced].sort(),
      [...(value.registryDependencies ?? [])].sort(),
      `${value.name}: references and registryDependencies disagree`,
    )
    for (const dependency of value.dependencies ?? []) {
      const pkg = unpinned(dependency)
      assert.ok(new RegExp(`["']${pkg}(/|["'])`).test(content), `${value.name}: ${pkg} unused`)
    }
  }
})

test("npm dependencies are pinned to the repo's versions", async () => {
  const ui = await readPackage("../../../packages/ui/package.json")
  const root = await readPackage("../../../package.json")
  const stylex = ui.dependencies?.["@stylexjs/stylex"]
  const unplugin = root.devDependencies?.["@stylexjs/unplugin"]
  assert.match(stylex ?? "", /^\d+\.\d+\.\d+$/)
  assert.match(unplugin ?? "", /^\d+\.\d+\.\d+$/)

  for (const value of served) {
    for (const dependency of [...(value.dependencies ?? []), ...(value.devDependencies ?? [])]) {
      assert.match(dependency, /^(@[a-z0-9-]+\/)?[a-z0-9.-]+@[^@\s]+$/, `${value.name}`)
      if (dependency.startsWith("@stylexjs/stylex@")) {
        assert.equal(dependency, `@stylexjs/stylex@${stylex}`)
      }
    }
  }
  assert.ok(item("theme").dependencies?.includes(`@stylexjs/stylex@${stylex}`))
  assert.deepEqual(init.devDependencies, [`@stylexjs/unplugin@${unplugin}`])
})

test("componentsAddedBy follows registry dependencies to every component, sorted by title", () => {
  const added = (name: string) => componentsAddedBy(registry, name).map(({ title }) => title)

  assert.deepEqual(added("toggle-group"), ["Button", "Spinner", "Toggle"])
  assert.deepEqual(added("button"), ["Spinner"])
  assert.deepEqual(added("spinner"), [])

  const sidebar = added("sidebar")
  for (const title of ["Button", "Input", "Sheet", "Tooltip"]) {
    assert.ok(sidebar.includes(title), `sidebar adds ${title}`)
  }
  assert.ok(!sidebar.includes("Sidebar"))
  assert.deepEqual(
    sidebar,
    [...sidebar].sort((a, b) => a.localeCompare(b)),
  )

  const slugs = componentsAddedBy(registry, "sidebar").map(({ slug }) => slug)
  assert.ok(slugs.includes("components/sheet"), slugs.join(" "))
})

type Node = {
  type: string
  name?: string
  value?: unknown
  url?: string
  lang?: string
  attributes?: { name?: string; value?: unknown }[]
  children?: Node[]
}

const installPage = (fence: string, name = "toggle") => `
<ComponentInstall name="${name}">

<Steps>
<Step>

\`\`\`bash
${fence}
\`\`\`

</Step>
</Steps>

</ComponentInstall>
`

async function expand(source: string) {
  const processor = unified()
    .use(remarkParse)
    .use(remarkMdx)
    .use(remarkRegistrySource, { importDemos: false })
  const file = {
    value: source,
    cwd: WEB_ROOT,
    path: path.join(WEB_ROOT, "content/docs/components/toggle.mdx"),
  }
  return (await processor.run(processor.parse(file), file)) as Node
}

const find = (tree: Node, test: (node: Node) => boolean) => {
  const found: Node[] = []
  visit(tree as never, (node: Node) => {
    if (test(node)) found.push(node)
  })
  return found
}

test("<ComponentInstall> expands into command and manual install tabs", async () => {
  const fence = `npm install ${(item("toggle").dependencies ?? []).map(unpinned).join(" ")}`
  const tree = await expand(installPage(fence))

  assert.equal(find(tree, (node) => node.name === "ComponentInstall").length, 0)
  const [tabs, ...rest] = find(tree, (node) => node.name === "InstallTabs")
  assert.ok(tabs, "no InstallTabs")
  assert.equal(rest.length, 0)

  const panels = new Map(
    (tabs.children ?? []).map((tab) => {
      assert.equal(tab.name, "InstallTab")
      const value = tab.attributes?.find((attribute) => attribute.name === "value")?.value
      return [value, tab] as const
    }),
  )
  assert.deepEqual([...panels.keys()], ["command", "manual"])

  const command = panels.get("command")!
  const commands = find(command, (node) => node.type === "code").map((node) => node.value)
  assert.deepEqual(commands, ["npx shadcn@latest add @arene/toggle"])
  const links = find(command, (node) => node.type === "link").map((node) => node.url)
  assert.deepEqual(links, [
    "/docs/installation",
    "/docs/components/button",
    "/docs/components/spinner",
  ])

  const manual = find(panels.get("manual")!, (node) => node.type === "code")
  assert.deepEqual(
    manual.map((node) => node.value),
    [fence],
  )
})

test("<ComponentInstall> dates the command tab by the item's last commit", async () => {
  const fence = `npm install ${(item("toggle").dependencies ?? []).map(unpinned).join(" ")}`
  const tree = await expand(installPage(fence))
  const [command] = find(tree, (node) =>
    Boolean(node.attributes?.some(({ name, value }) => name === "value" && value === "command")),
  )
  assert.ok(command, "no command tab")

  const updated = item("toggle").meta?.updated
  assert.ok(updated, "toggle.tsx has no commit date")
  const times = find(command, (node) => node.name === "time")
  assert.deepEqual(
    times.map((node) => node.attributes?.find(({ name }) => name === "dateTime")?.value),
    [updated],
  )
  const [label] = find(times[0]!, (node) => node.type === "text").map((node) => node.value)
  assert.match(String(label), /^[A-Z][a-z]{2} \d{1,2}, \d{4}$/)
})

test("<ComponentInstall> rejects a manual fence that disagrees with the component's imports", async () => {
  const [first = "", ...others] = (item("toggle").dependencies ?? []).map(unpinned)
  await assert.rejects(
    expand(installPage(`npm install ${[...others, "left-pad"].join(" ")}`)),
    (error: Error) => {
      assert.match(error.message, new RegExp(`missing ${first}`))
      assert.match(error.message, /extra left-pad/)
      return true
    },
  )
  await assert.rejects(expand(installPage("echo no install here")), /missing/)
})

test("<ComponentInstall> takes a lib and checks its fence against the lib's imports", async () => {
  const dependencies = (item("shimmer").dependencies ?? []).map(unpinned)
  const tree = await expand(installPage(`npm install ${dependencies.join(" ")}`, "shimmer"))

  const commands = find(tree, (node) => node.type === "code").map((node) => node.value)
  assert.ok(commands.includes("npx shadcn@latest add @arene/shimmer"), commands.join(" "))

  await assert.rejects(
    expand(installPage(`npm install ${[...dependencies, "left-pad"].join(" ")}`, "shimmer")),
    /shimmer\.ts's imports \(extra left-pad\)/,
  )
  await assert.rejects(expand(installPage("npm install", "theme")), /not a published/)
})
