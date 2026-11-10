import assert from "node:assert/strict"
import { mkdtemp, rm, writeFile } from "node:fs/promises"
import path from "node:path"
import test from "node:test"
import stylex from "@stylexjs/unplugin/vite"
import { build } from "vite"
import { assertResolvedTokens, stylexTokenCheck } from "../plugins/stylex-token-check"

test("CSS token validation permits external variables and rejects undefined StyleX variables", () => {
  assertResolvedTokens(".a{width:var(--consumer-width);color:var(--x123)}:root{--x123:red}")
  assert.throws(() => assertResolvedTokens(".a{color:var(--x123)}"), /--x123/)
})

test("a wrong compiler alias leaves unresolved variables and fails the build; restoring it passes", async (t) => {
  const dir = await mkdtemp(path.join(import.meta.dirname, "../node_modules/.tokens-"))
  try {
    const theme =
      'import * as stylex from "@stylexjs/stylex"; export const space = stylex.defineConsts({s4:"1rem"}); export const color = stylex.defineVars({foreground:"red"});'
    const actual = path.join(dir, "actual.stylex.ts")
    const wrong = path.join(dir, "wrong.stylex.ts")
    const entry = path.join(dir, "entry.ts")
    await writeFile(actual, theme)
    await writeFile(wrong, theme)
    await writeFile(path.join(dir, "base.css"), "body{margin:0}")
    await writeFile(
      entry,
      'import "./base.css"; import * as stylex from "@stylexjs/stylex"; import {space,color} from "@probe/theme.stylex"; const styles=stylex.create({base:{padding:space.s4,color:color.foreground}}); console.log(stylex.props(styles.base));',
    )
    await writeFile(
      path.join(dir, "index.html"),
      '<script type="module" src="./entry.ts"></script>',
    )
    let compiledCSS = ""
    const compile = (target: string) =>
      build({
        configFile: false,
        root: dir,
        logLevel: "silent",
        resolve: { alias: { "@probe/theme.stylex": actual } },
        plugins: [
          stylex({
            unstable_moduleResolution: { type: "commonJS", rootDir: dir },
            aliases: { "@probe/theme.stylex": [target] },
          }),
          {
            name: "capture-css",
            enforce: "post",
            generateBundle(_, bundle) {
              compiledCSS = Object.values(bundle)
                .flatMap((entry) =>
                  entry.type === "asset" && entry.fileName.endsWith(".css")
                    ? [String(entry.source)]
                    : [],
                )
                .join("\n")
            },
          },
          stylexTokenCheck(),
        ],
        build: {
          write: false,
          minify: false,
          rollupOptions: { input: path.join(dir, "index.html") },
        },
      })
    await compile(actual)
    await assert.rejects(compile(wrong), /Unresolved StyleX tokens/)
    t.diagnostic(`Broken alias CSS: ${compiledCSS}`)
    await compile(actual)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})
