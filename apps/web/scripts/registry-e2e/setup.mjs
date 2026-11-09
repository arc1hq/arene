import { readFileSync, rmSync, writeFileSync } from "node:fs"
import path from "node:path"

const app = process.argv[2]

const VITE_CONFIG = `import path from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import stylex from "@stylexjs/unplugin/vite"

export default defineConfig({
  plugins: [
    stylex({
      aliases: { "@/*": [path.join(import.meta.dirname, "src/*")] },
      useCSSLayers: { before: ["carbon.base"] },
    }),
    react(),
  ],
  resolve: { tsconfigPaths: true },
  build: { cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"] },
})
`

const BROWSERSLIST = ["chrome >= 123", "edge >= 123", "firefox >= 120", "safari >= 17.5"]

const edit = (file, change) => {
  const target = path.join(app, file)
  const before = readFileSync(target, "utf8")
  const after = change(before)
  if (after === before) throw new Error(`${file} did not change`)
  writeFileSync(target, after)
}

const json = (value) => `${JSON.stringify(value, null, 2)}\n`

edit("vite.config.ts", () => VITE_CONFIG)

edit("package.json", (text) => json({ ...JSON.parse(text), browserslist: BROWSERSLIST }))

edit("tsconfig.json", (text) => {
  const config = JSON.parse(text)
  return json({
    ...config,
    compilerOptions: { ...config.compilerOptions, paths: { "@/*": ["./src/*"] } },
  })
})

edit("tsconfig.app.json", (text) =>
  text.replace(/"compilerOptions":\s*\{/, `$&\n    "paths": { "@/*": ["./src/*"] },`),
)

edit("tsconfig.node.json", (text) =>
  text
    .replace(/"moduleResolution":\s*"[^"]*",?\s*\n/, "")
    .replace(/"module":\s*"[^"]*",/, `"module": "esnext",\n    "moduleResolution": "bundler",`),
)

edit("src/main.tsx", (text) =>
  [
    `import "./styles/theme.css"`,
    `import "./styles/interop.css"`,
    text.replace(/^import ['"]\.\/index\.css['"];?\n/m, ""),
  ].join("\n"),
)

rmSync(path.join(app, "src/index.css"))
console.log("vite.config.ts, browserslist, tsconfig paths, tsconfig.node.json, main.tsx")
