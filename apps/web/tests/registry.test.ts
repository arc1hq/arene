import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { registerHooks } from "node:module"
import { test } from "node:test"
import { rawConfigSchema, registryItemSchema, registrySchema } from "shadcn/schema"

registerHooks({
  resolve(specifier, context, next) {
    const extensionless = /^\.\.?\//.test(specifier) && !/\.[cm]?[jt]sx?$/.test(specifier)
    if (extensionless && context.parentURL?.endsWith(".ts")) {
      return next(`${specifier}.ts`, context)
    }
    return next(specifier, context)
  },
})

const { buildRegistry, registryCatalog } = await import("../plugins/registry.ts")

const SITE = "https://carbon.style"
const registry = await buildRegistry(SITE)
const items = [...registry.items.values()]
const item = (name: string) => {
  const found = registry.items.get(name)
  assert.ok(found, `missing item ${name}`)
  return found
}
const local = (dependency: string) => dependency.replace(/^@carbon\//, "")

const readPackage = async (file: string) =>
  JSON.parse(await readFile(new URL(file, import.meta.url), "utf8")) as {
    dependencies?: Record<string, string>
    devDependencies?: Record<string, string>
  }

test("every item parses with shadcn's item schema", () => {
  for (const value of items) {
    const result = registryItemSchema.safeParse(value)
    assert.ok(result.success, `${value.name}: ${result.error?.message}`)
  }
})

test("the catalog parses with shadcn's registry schema and carries no file content", () => {
  const catalog = registryCatalog(registry, SITE)
  const result = registrySchema.safeParse(catalog)
  assert.ok(result.success, result.error?.message)
  assert.equal(catalog.items.length, items.length)
  for (const entry of catalog.items) {
    for (const file of entry.files) assert.ok(!("content" in file), `${entry.name}: ${file.path}`)
  }
})

test("no item carries fields the CLI turns into Tailwind", () => {
  for (const value of items) {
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
  const visit = (name: string, path: string[]) => {
    assert.ok(!path.includes(name), `cycle: ${[...path, name].join(" -> ")}`)
    if (done.has(name)) return
    for (const dependency of item(name).registryDependencies ?? []) {
      visit(local(dependency), [...path, name])
    }
    done.add(name)
  }
  for (const value of items) visit(value.name, [])
})

test("every component depends on the theme", () => {
  for (const value of items.filter((entry) => entry.type === "registry:ui")) {
    assert.ok(value.registryDependencies?.includes("@carbon/theme"), value.name)
  }
})

test("init ships the theme files byte for byte, so adding the theme after it is a no-op", () => {
  const init = item("init")
  for (const file of item("theme").files) {
    const twin = init.files.find((candidate) => candidate.path === file.path)
    assert.ok(twin, `init is missing ${file.path}`)
    assert.equal(twin.target, file.target)
    assert.equal(twin.type, file.type)
    assert.equal(twin.content, file.content)
  }
  assert.deepEqual(init.dependencies, item("theme").dependencies)
})

test("init writes a components.json that names the registry by {name} only", () => {
  const file = item("init").files.find((candidate) => candidate.target === "~/components.json")
  assert.ok(file, "init has no components.json")
  const config = JSON.parse(file.content) as { registries: Record<string, string> }
  assert.ok(rawConfigSchema.safeParse(config).success)
  const url = config.registries["@carbon"]
  assert.equal(url, `${SITE}/r/{name}.json`)
  assert.ok(!url?.includes("{style}"))
})

test("every file is universal or aliased, never a path the CLI has to guess", () => {
  for (const value of items) {
    for (const file of value.files) {
      const target = file.target ?? ""
      const universal = value.type === "registry:item"
      assert.ok(
        universal
          ? file.type === "registry:file" && target.length > 0
          : /^@(ui|lib)\//.test(target),
        `${value.name}: ${file.type} -> ${target}`,
      )
    }
  }
})

test("shipped imports match registry dependencies and use consumer aliases", () => {
  const importPattern = /(?:^|\n)\s*(?:import|export)\s(?:[^"';]*?\sfrom\s*)?["']([^"']+)["']/g
  for (const value of items) {
    for (const file of value.files) {
      const content = file.content ?? ""
      assert.ok(!/["']@(ui|icons)\//.test(content), `${value.name}: ${file.path}`)
      for (const [, specifier = ""] of content.matchAll(importPattern)) {
        const shipped = /^@\/(?:lib|components\/ui)\/([a-z0-9-]+)$/.exec(specifier)?.[1]
        const needed = shipped ?? (specifier.startsWith("@/theme/") ? "theme" : undefined)
        if (!needed) continue
        assert.ok(
          value.registryDependencies?.includes(`@carbon/${needed}`),
          `${value.name} imports ${specifier} without @carbon/${needed}`,
        )
      }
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

  for (const value of items) {
    for (const dependency of [...(value.dependencies ?? []), ...(value.devDependencies ?? [])]) {
      assert.match(dependency, /^(@[a-z0-9-]+\/)?[a-z0-9.-]+@[^@\s]+$/, `${value.name}`)
      if (dependency.startsWith("@stylexjs/stylex@")) {
        assert.equal(dependency, `@stylexjs/stylex@${stylex}`)
      }
    }
  }
  assert.ok(item("theme").dependencies?.includes(`@stylexjs/stylex@${stylex}`))
  assert.deepEqual(item("init").devDependencies, [`@stylexjs/unplugin@${unplugin}`])
})
