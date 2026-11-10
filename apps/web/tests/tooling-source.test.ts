import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import path from "node:path"
import test from "node:test"
import remarkParse from "remark-parse"
import remarkMdx from "remark-mdx"
import { unified } from "unified"
import { remarkRegistrySource, TOOLING_SOURCES } from "../plugins/remark-registry-source"

const cwd = path.resolve(import.meta.dirname, "..")

const processor = unified().use(remarkParse).use(remarkMdx).use(remarkRegistrySource)

test("tooling embeds contain the live files without broadening file path access", async () => {
  for (const [name, source] of Object.entries(TOOLING_SOURCES)) {
    const tree = await processor.run(processor.parse(`<ComponentSource file="${name}" />`), { cwd })
    const code = tree.children[0] as { type: string; value: string }
    assert.equal(code.type, "code")
    assert.equal(
      code.value.trimEnd(),
      (await readFile(path.resolve(cwd, source), "utf8")).trimEnd(),
    )
  }
  for (const name of ["../../package.json", "../../scripts/other.mjs", "../ui-other/file.ts"]) {
    await assert.rejects(
      processor.run(processor.parse(`<ComponentSource file="${name}" />`), { cwd }),
      /escapes/,
    )
  }
})
