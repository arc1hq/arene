import assert from "node:assert/strict"
import { execFile } from "node:child_process"
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises"
import path from "node:path"
import test from "node:test"
import { promisify } from "node:util"
import {
  activeValues,
  choice,
  definePlayground,
  initialValues,
  jsx,
  toggle,
  playgroundCode,
  type Control,
  type Playground,
} from "../src/lib/playground"

const root = path.resolve(import.meta.dirname, "..")
const directory = path.join(root, "src/registry/playgrounds")
const names = (await readdir(directory))
  .filter((file) => file.endsWith(".controls.ts"))
  .map((file) => file.slice(0, -".controls.ts".length))

const load = async (name: string): Promise<Playground> =>
  (await import(path.join(directory, `${name}.controls.ts`))).default

function alternatives(control: Control): unknown[] {
  switch (control.type) {
    case "choice":
      return [...control.options]
    case "toggle":
      return [true, false]
    case "range":
      return [control.min, control.max]
    case "text":
      return [control.initial, "", `a "quoted" \\ <b> {value}`]
  }
}

function sources(playground: Playground) {
  const base = initialValues(playground)
  const variations = Object.entries(playground.controls).flatMap(([name, control]) =>
    alternatives(control).map((value) => ({ ...base, [name]: value })),
  )
  return new Set([base, ...variations].map((values) => playgroundCode(playground, values)))
}

test("a string prop with an HTML entity is written as an expression", () => {
  assert.equal(jsx("Input", { placeholder: "a &amp; b" }), '<Input placeholder={"a &amp; b"} />')
})

test("a hidden control gives the component its fallback", () => {
  const playground = definePlayground({
    controls: {
      auto: toggle({ fallback: true }),
      side: choice(["top", "bottom"], { fallback: "bottom", when: ({ auto }) => !auto }),
    },
    code: () => "",
  }) as unknown as Playground
  assert.equal(activeValues(playground, { auto: true, side: "top" }).side, "bottom")
  assert.equal(activeValues(playground, { auto: false, side: "top" }).side, "top")
})

test("each playground is on a page", async () => {
  const pages = await readdir(path.join(root, "content/docs/components"))
  const content = await Promise.all(
    pages.map((page) => readFile(path.join(root, "content/docs/components", page), "utf8")),
  )
  for (const name of names) {
    assert.ok(
      content.some((page) => page.includes(`<ComponentPlayground name="${name}"`)),
      `${name} is not used`,
    )
  }
})

test("the code each playground writes type-checks against the components", async () => {
  const parent = path.join(root, "node_modules/.cache")
  await mkdir(parent, { recursive: true })
  const temporary = await mkdtemp(path.join(parent, "playgrounds-"))
  try {
    for (const name of names) {
      let index = 0
      for (const source of sources(await load(name))) {
        await writeFile(path.join(temporary, `${name}-${index++}.tsx`), `${source}\n`)
      }
    }
    await writeFile(
      path.join(temporary, "tsconfig.json"),
      JSON.stringify({
        extends: "@arene/typescript-config/react-library.json",
        compilerOptions: {
          verbatimModuleSyntax: false,
          declaration: false,
          declarationMap: false,
          types: ["react"],
          paths: {
            "@/components/ui/*": ["../../../../../packages/ui/src/base/*"],
            "@/theme/*": ["../../../../../packages/ui/src/theme/*"],
            "@/lib/*": ["../../../../../packages/ui/src/lib/*"],
            "@ui/*": ["../../../../../packages/ui/src/*"],
          },
        },
        include: ["*.tsx"],
      }),
    )
    const tsc = path.join(root, "node_modules/.bin/tsc")
    await promisify(execFile)(tsc, ["-p", temporary], { cwd: root }).catch(
      (error: { stdout?: string }) => assert.fail(error.stdout ?? String(error)),
    )
  } finally {
    await rm(temporary, { recursive: true, force: true })
  }
})
