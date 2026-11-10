import assert from "node:assert/strict"
import { mkdtemp, rm, writeFile } from "node:fs/promises"
import path from "node:path"
import { runInNewContext } from "node:vm"
import test from "node:test"
import stylex from "@stylexjs/unplugin/vite"
import { build } from "vite"

test("visibility preserves an explicit visible display after merging over a base display", async () => {
  const dir = await mkdtemp(path.join(import.meta.dirname, "../node_modules/.visibility-"))
  const themeDir = path.resolve(import.meta.dirname, "../../../packages/ui/src/theme")
  const expected = {
    flexFromSm: "flex",
    blockFromSm: "block",
    flexBelowMd: "flex",
    flexFromMd: "flex",
    inlineFlexBelowMd: "inline-flex",
    inlineFlexFromMd: "inline-flex",
    blockFromMd: "block",
    blockFromXl: "block",
  }
  try {
    const entry = path.join(dir, "entry.ts")
    await writeFile(path.join(dir, "base.css"), "body{margin:0}")
    await writeFile(
      path.join(dir, "index.html"),
      '<script type="module" src="./entry.ts"></script>',
    )
    await writeFile(
      entry,
      `
      import "./base.css"
      import * as stylex from "@stylexjs/stylex"
      import { visibility } from ${JSON.stringify(path.join(themeDir, "visibility.ts"))}
      const base = stylex.create({ flex: { display: "flex" } })
      globalThis.probes = {
        ${Object.keys(expected)
          .map((key) => `${key}: stylex.props(base.flex, visibility.${key})`)
          .join(",\n")}
      }
    `,
    )
    let js = ""
    let css = ""
    await build({
      configFile: false,
      root: dir,
      logLevel: "silent",
      plugins: [
        stylex({ unstable_moduleResolution: { type: "commonJS", rootDir: themeDir } }),
        {
          name: "capture-visibility",
          enforce: "post",
          generateBundle(_, bundle) {
            for (const output of Object.values(bundle)) {
              if (output.type === "chunk") js = output.code
              else if (output.fileName.endsWith(".css")) css += String(output.source)
            }
          },
        },
      ],
      build: {
        write: false,
        minify: false,
        cssMinify: false,
        modulePreload: false,
        rollupOptions: { input: path.join(dir, "index.html") },
      },
    })
    const result: Record<string, { className: string }> = runInNewContext(
      `${js}; globalThis.probes`,
    )
    for (const [key, display] of Object.entries(expected)) {
      const declarations = result[key].className
        .split(" ")
        .flatMap((name) =>
          [...css.matchAll(new RegExp(`\\.${name}(?=[\\s:{.])[^{}]*\\{([^}]+)\\}`, "g"))].map(
            (match) => match[1],
          ),
        )
        .join("\n")
      assert.match(declarations, new RegExp(`display:\\s*${display}\\s*[;}]?`), key)
      assert.match(declarations, /display:\s*none/, key)
    }
    assert.match(css, /@media[^{}]*48rem/)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})
