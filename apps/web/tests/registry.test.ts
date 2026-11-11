import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import path from "node:path"
import { test } from "node:test"
import remarkMdx from "remark-mdx"
import remarkParse from "remark-parse"
import { rawConfigSchema, registryItemSchema, registrySchema } from "shadcn/schema"
import { unified } from "unified"
import { visit } from "unist-util-visit"
import {
  buildRegistry,
  componentsAddedBy,
  registryCatalog,
  setupItem,
} from "../plugins/registry.ts"
import { remarkRegistrySource } from "../plugins/remark-registry-source.ts"

type Item = ReturnType<typeof setupItem>

const SITE = "https://carbon.style"
const WEB_ROOT = path.resolve(import.meta.dirname, "..")

const registry = await buildRegistry()
const init = setupItem(registry, SITE)
const items = [...registry.items.values()]
const served = [init, ...items]

const item = (name: string) => {
  const found = registry.items.get(name)
  assert.ok(found, `missing item ${name}`)
  return found
}
const local = (dependency: string) => dependency.replace(/^@carbon\//, "")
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
      assert.match(dependency, /^@carbon\/[a-z0-9-]+$/, `${value.name}: ${dependency}`)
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
    assert.ok(!value.registryDependencies?.includes("@carbon/theme"), value.name)
  }
  assert.ok(!init.registryDependencies?.includes("@carbon/theme"))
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

test("init writes a valid components.json with rsc on and the @carbon registry URL", () => {
  const config = componentsJson(init)
  parsed("components.json", rawConfigSchema.safeParse(config))
  assert.equal(config.rsc, true)
  assert.deepEqual(config.registries, { "@carbon": `${SITE}/r/{name}.json` })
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

test("shipped sources reference carbon only through consumer aliases the registry provides", () => {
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
        referenced.add(`@carbon/${shipped}`)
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

  assert.deepEqual(added("toggle-group"), ["Button", "Toggle"])
  assert.deepEqual(added("button"), [])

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
  assert.deepEqual(commands, ["npx shadcn@latest add @carbon/toggle"])
  const links = find(command, (node) => node.type === "link").map((node) => node.url)
  assert.deepEqual(links, ["/docs/installation", "/docs/components/button"])

  const manual = find(panels.get("manual")!, (node) => node.type === "code")
  assert.deepEqual(
    manual.map((node) => node.value),
    [fence],
  )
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
  assert.ok(commands.includes("npx shadcn@latest add @carbon/shimmer"), commands.join(" "))

  await assert.rejects(
    expand(installPage(`npm install ${[...dependencies, "left-pad"].join(" ")}`, "shimmer")),
    /shimmer\.ts's imports \(extra left-pad\)/,
  )
  await assert.rejects(expand(installPage("npm install", "theme")), /not a published/)
})
