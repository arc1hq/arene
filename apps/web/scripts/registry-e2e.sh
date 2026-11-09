#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 1 ]]; then
  echo "usage: $0 <base-url>   e.g. $0 http://localhost:3001 or $0 https://carbon.style" >&2
  exit 2
fi

BASE_URL="${1%/}"
WORK="$(mktemp -d "${TMPDIR:-/tmp}/carbon-registry-e2e.XXXXXX")"
APP="$WORK/app"
LOGS="$WORK/logs"
mkdir -p "$LOGS"

export npm_config_yes=true
export npm_config_fund=false
export npm_config_audit=false
export CI=1

PASSED=()
FAILED=()

summary() {
  local status=$?
  echo
  echo "== registry e2e: $BASE_URL"
  for line in "${PASSED[@]+"${PASSED[@]}"}"; do echo "  PASS  $line"; done
  for line in "${FAILED[@]+"${FAILED[@]}"}"; do echo "  FAIL  $line"; done
  echo "  work dir: $WORK"
  if [[ $status -eq 0 && ${#FAILED[@]} -eq 0 ]]; then
    echo "PASS (${#PASSED[@]} checks)"
  else
    echo "FAIL (${#FAILED[@]} failed, ${#PASSED[@]} passed)"
    [[ $status -eq 0 ]] && exit 1
  fi
}
trap summary EXIT

check() {
  local label="$1"
  shift
  local output
  if output="$("$@" 2>&1)"; then
    PASSED+=("$label${output:+ (${output##*$'\n'})}")
  else
    FAILED+=("$label${output:+: ${output##*$'\n'}}")
  fi
  printf '%s\n%s\n\n' "$label" "$output" >>"$LOGS/checks.log"
}

run() {
  local name="$1"
  shift
  echo "-> $name"
  if ! (cd "$APP" && "$@") >"$LOGS/$name.log" 2>&1 </dev/null; then
    FAILED+=("$name exited non-zero (see $LOGS/$name.log)")
    tail -n 40 "$LOGS/$name.log" >&2
    exit 1
  fi
}

has_file() { [[ -s "$APP/$1" ]]; }
log_has() { grep -Eiq "$2" "$LOGS/$1.log"; }
log_lacks() { ! grep -Eiq "$2" "$LOGS/$1.log"; }
digest() { (cd "$APP" && shasum -a 256 "$@"); }

echo "work dir: $WORK"
check "registry serves $BASE_URL/r/init.json" curl -fsS -o "$LOGS/init.json" "$BASE_URL/r/init.json"

echo "-> scaffold"
(cd "$WORK" && npm create vite@latest app -- --template react-ts --no-interactive) \
  >"$LOGS/scaffold.log" 2>&1 </dev/null
run install npm install

run init npx -y shadcn@latest add "$BASE_URL/r/init.json" --yes

THEME_FILES=(
  src/styles/theme.css
  src/styles/interop.css
  src/theme/tokens.stylex.ts
  src/theme/breakpoints.stylex.ts
  src/theme/markers.stylex.ts
  src/theme/states.ts
)

check "init wrote components.json" has_file components.json
check "components.json points @carbon at $BASE_URL/r/{name}.json" node -e '
  const config = require(process.argv[1])
  if (config.registries?.["@carbon"] !== `${process.argv[2]}/r/{name}.json`) process.exit(1)
' "$APP/components.json" "$BASE_URL"
for file in "${THEME_FILES[@]}"; do check "init wrote $file" has_file "$file"; done
check "@stylexjs/unplugin is a devDependency at the registry's pin" node -e '
  const [app, item] = process.argv.slice(1)
  const pkg = require(`${app}/package.json`)
  const pinned = require(item).devDependencies.find((d) => d.startsWith("@stylexjs/unplugin@"))
  const installed = require(`${app}/node_modules/@stylexjs/unplugin/package.json`).version
  if (!pkg.devDependencies?.["@stylexjs/unplugin"] || pkg.dependencies?.["@stylexjs/unplugin"]) process.exit(1)
  if (pinned !== `@stylexjs/unplugin@${installed}`) throw new Error(`${pinned} vs ${installed}`)
  console.log(`${installed}, saved as ${pkg.devDependencies["@stylexjs/unplugin"]}`)
' "$APP" "$LOGS/init.json"
check "@stylexjs/stylex and the fonts are dependencies at the registry's pins" node -e '
  const [app, item] = process.argv.slice(1)
  const deps = require(`${app}/package.json`).dependencies ?? {}
  for (const dependency of require(item).dependencies) {
    const name = dependency.slice(0, dependency.lastIndexOf("@"))
    if (!deps[name]) throw new Error(`${name} missing`)
  }
  const stylex = require(`${app}/node_modules/@stylexjs/stylex/package.json`).version
  if (!require(item).dependencies.includes(`@stylexjs/stylex@${stylex}`)) throw new Error(stylex)
' "$APP" "$LOGS/init.json"

echo "-> manual setup"
cat >"$APP/vite.config.ts" <<'EOF'
import path from "node:path"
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
EOF

node - "$APP" <<'EOF'
const fs = require("node:fs")
const path = require("node:path")
const app = process.argv[2]
const edit = (file, change) => {
  const target = path.join(app, file)
  const before = fs.readFileSync(target, "utf8")
  const after = change(before)
  if (after === before) throw new Error(`${file} did not change`)
  fs.writeFileSync(target, after)
}

edit("package.json", (text) => {
  const pkg = JSON.parse(text)
  pkg.browserslist = ["chrome >= 123", "edge >= 123", "firefox >= 120", "safari >= 17.5"]
  return `${JSON.stringify(pkg, null, 2)}\n`
})
edit("tsconfig.json", (text) => {
  const config = JSON.parse(text)
  config.compilerOptions = { ...config.compilerOptions, paths: { "@/*": ["./src/*"] } }
  return `${JSON.stringify(config, null, 2)}\n`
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
fs.rmSync(path.join(app, "src/index.css"))
EOF

THEME_DIGEST="$(digest "${THEME_FILES[@]}")"

COMPONENTS=(button combobox sidebar field checkbox toast dialog)
run add npx -y shadcn@latest add "${COMPONENTS[@]/#/@carbon/}" --yes

for name in "${COMPONENTS[@]}" input input-group sheet tooltip; do
  check "add wrote src/components/ui/$name.tsx" has_file "src/components/ui/$name.tsx"
done
for name in state-styles field-state; do
  check "add wrote src/lib/$name.ts" has_file "src/lib/$name.ts"
done
check "add left the theme files untouched" test "$(digest "${THEME_FILES[@]}")" = "$THEME_DIGEST"
check "add asked about no existing file" log_lacks add "already exists|overwrite\?"
check "add skipped only the identical theme files" log_has add "Skipped ${#THEME_FILES[@]} files"
check "add wrote nothing outside src/" bash -c "! test -e '$APP/@'"
check "add wrote no Tailwind config or CSS variables" bash -c \
  "! ls '$APP'/tailwind.config.* >/dev/null 2>&1 && ! grep -q '@theme\|@tailwind\|--radius:' '$APP/src/styles/theme.css'"

cat >"$APP/src/App.tsx" <<'EOF'
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function App() {
  return (
    <main>
      <Button>Save</Button>
      <Field orientation="horizontal">
        <Checkbox id="terms" />
        <FieldLabel>Accept terms</FieldLabel>
      </Field>
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" placeholder="you@example.com" />
        <FieldDescription>We never share it.</FieldDescription>
      </Field>
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hello</DialogTitle>
            <DialogDescription>From the carbon registry.</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </main>
  )
}
EOF

run typecheck npx tsc -b
run build npx vite build

check "the build emitted a stylesheet" bash -c "ls '$APP'/dist/assets/*.css >/dev/null"
check "compiled tokens resolve to real values" node - "$APP/dist/assets" <<'EOF'
const fs = require("node:fs")
const path = require("node:path")
const dir = process.argv[2]
const read = (ext) =>
  fs.readdirSync(dir).filter((f) => f.endsWith(ext)).map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n")
const css = read(".css")
const js = read(".js")
const fail = (message) => {
  console.error(message)
  process.exit(1)
}

const declared = new Map()
for (const [, name, value] of css.matchAll(/(--[\w-]+)\s*:\s*([^;}]*)/g)) {
  if (!declared.has(name)) declared.set(name, value.trim())
}
const empty = [...declared].filter(([, value]) => value === "")
if (empty.length) fail(`empty custom properties: ${empty.map(([n]) => n).join(" ")}`)
if (/var\(\s*(--)?\s*\)/.test(css)) fail("a var() with no name")
if (css.includes("--lightningcss-")) fail("light-dark() was downleveled into the lightningcss polyfill")

const themed = [...declared].filter(([, value]) => value.includes("light-dark("))
if (themed.length < 20) fail(`only ${themed.length} custom properties hold light-dark() pairs`)

for (const flat of ["--border", "--ring-50"]) {
  if (!declared.get(flat)) fail(`the interop group did not publish ${flat}`)
}

const hashed = [...new Set([...css.matchAll(/var\((--x[\w-]+)/g)].map((m) => m[1]))]
const undefinedVars = hashed.filter((name) => !declared.has(name))
if (undefinedVars.length) fail(`StyleX variables read but never declared: ${undefinedVars.join(" ")}`)

const resolve = (value, depth = 0) => {
  const ref = /^var\((--[\w-]+)\)$/.exec(value)
  if (!ref) return value
  return depth < 8 && declared.has(ref[1]) ? resolve(declared.get(ref[1]), depth + 1) : ""
}
const colour = (value) => /light-dark\(|oklch\(/.test(resolve(value))
if (!colour(declared.get("--border"))) fail("--border does not resolve to a colour")
const fills = [...css.matchAll(/background-color:\s*(var\(--x[\w-]+\))/g)].map((m) => m[1])
if (!fills.some(colour)) fail("no background-color reads a token that resolves to a colour")

const selectors = new Set([...css.matchAll(/\.(x[a-z0-9]{4,})/g)].map((m) => m[1]))
const referenced = new Set()
for (const [, body] of js.matchAll(/\{([^{}]*?)\$\$css:(?:!0|true)\}/g)) {
  for (const [, value] of body.matchAll(/:\s*[`"']([^`"']*)[`"']/g)) {
    for (const name of value.split(/\s+/)) if (name) referenced.add(name)
  }
}
if (referenced.size < 100) fail(`only ${referenced.size} StyleX class names in the bundle`)
const missing = [...referenced].filter((name) => !selectors.has(name))
if (missing.length) fail(`${missing.length} class names in the bundle have no rule: ${missing.slice(0, 10).join(" ")}`)
if (!/@layer carbon\.base/.test(css)) fail("theme.css's carbon.base layer is missing")
console.log(`${themed.length} light-dark tokens, ${referenced.size} class names, all with rules`)
EOF

run reinit npx -y shadcn@latest add "$BASE_URL/r/init.json" --yes
check "re-running init skips all seven identical files" log_has reinit "Skipped 7 files"
check "re-running init asked about no existing file" log_lacks reinit "already exists|overwrite\?"
check "re-running init left the theme files untouched" test "$(digest "${THEME_FILES[@]}")" = "$THEME_DIGEST"
