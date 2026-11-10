import assert from "node:assert/strict"
import { mkdtempSync, rmSync, writeFileSync } from "node:fs"
import path from "node:path"
import { tmpdir } from "node:os"
import { spawnSync } from "node:child_process"
import test from "node:test"

test("local lint rule enforces leading inside StyleX creates, including nested selectors", () => {
  const lint = (source: string) => {
    const dir = mkdtempSync(path.join(tmpdir(), "carbon-lint-"))
    const file = path.join(dir, "probe.tsx")
    try {
      writeFileSync(file, source)
      return spawnSync(
        "pnpm",
        [
          "exec",
          "oxlint",
          "--config",
          path.resolve(import.meta.dirname, "../../../.oxlintrc.json"),
          file,
        ],
        {
          cwd: new URL("..", import.meta.url),
          encoding: "utf8",
        },
      )
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  }
  const prefix = 'import * as sx from "@stylexjs/stylex"; export const styles = sx.create('
  for (const object of ["{base:{fontSize:12}}", '{base:{"::before":{fontSize:12}}}']) {
    const result = lint(prefix + object + ")")
    assert.equal(result.status, 1, result.stdout + result.stderr)
    assert.match(result.stdout + result.stderr, /Pair fontSize with lineHeight/)
  }
  for (const source of [
    prefix + "{base:{fontSize:12,lineHeight:1.5}})",
    "const unrelated = {fontSize:12}; console.log(unrelated)",
    'import {create} from "@stylexjs/stylex"; export const styles=create({base:{fontSize:12,lineHeight:1.5}})',
  ]) {
    const result = lint(source)
    assert.equal(result.status, 0, result.stdout + result.stderr)
  }
})
