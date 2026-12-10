#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 1 ]]; then
  echo "usage: $0 <base-url>   e.g. $0 http://localhost:3001 or $0 https://www.arene.style" >&2
  echo "       SHADCN_VERSION=latest $0 <base-url> runs the newest CLI instead of the pinned one" >&2
  echo "       REGISTRY_COMPONENTS=\"button dialog\" $0 <base-url> adds only those instead of every component" >&2
  exit 2
fi

BASE_URL="${1%/}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
HELPERS="$HERE/registry-e2e"
PINNED="$(node -p 'require(process.argv[1]).devDependencies.shadcn' "$HERE/../package.json")"
SHADCN="shadcn@${SHADCN_VERSION:-$PINNED}"
WORK="$(mktemp -d "${TMPDIR:-/tmp}/arene-registry-e2e.XXXXXX")"
APP="$WORK/app"
LOGS="$WORK/logs"
mkdir -p "$LOGS"

export npm_config_yes=true
export npm_config_fund=false
export npm_config_audit=false
export CI=1
export NO_COLOR=1

PASSED=()
FAILED=()

summary() {
  local status=$?
  echo
  echo "== registry e2e: $BASE_URL with $SHADCN"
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

shadcn() { npx -y "$SHADCN" "$@"; }
has_file() { [[ -s "$APP/$1" ]]; }
log_has() { grep -Eiq "$2" "$LOGS/$1.log"; }
log_lacks() { ! grep -Eiq "$2" "$LOGS/$1.log"; }
log_names_none() {
  local log="$1" file
  shift
  for file in "$@"; do
    if grep -Fq "$file" "$LOGS/$log.log"; then
      echo "$log mentions $file"
      return 1
    fi
  done
}
sha256() {
  if command -v shasum >/dev/null 2>&1; then shasum -a 256 "$@"; else sha256sum "$@"; fi
}
digest() { (cd "$APP" && sha256 "$@"); }

echo "work dir: $WORK"
echo "shadcn: $SHADCN (pinned $PINNED${SHADCN_VERSION:+, overridden by SHADCN_VERSION})"

if ! curl -fsS -o "$LOGS/init.json" "$BASE_URL/r/init.json" 2>"$LOGS/fetch.log"; then
  FAILED+=("registry serves $BASE_URL/r/init.json: $(tail -n 1 "$LOGS/fetch.log")")
  exit 1
fi
PASSED+=("registry serves $BASE_URL/r/init.json")

THEME_FILES=()
while IFS= read -r file; do THEME_FILES+=("$file"); done \
  < <(node "$HELPERS/theme-files.mjs" "$LOGS/init.json")
INIT_FILES="$(node "$HELPERS/theme-files.mjs" "$LOGS/init.json" count)"
echo "init.json ships $INIT_FILES files: components.json and ${THEME_FILES[*]}"

echo "-> scaffold"
(cd "$WORK" && npm create vite@latest app -- --template react-ts --no-interactive) \
  >"$LOGS/scaffold.log" 2>&1 </dev/null
run install npm install

run init shadcn add "$BASE_URL/r/init.json" --yes

check "init wrote components.json" has_file components.json
cp "$APP/components.json" "$WORK/components.served.json"
check "components.json has rsc on and @arene at $BASE_URL or production" \
  node "$HELPERS/registry-url.mjs" "$APP/components.json" "$BASE_URL"
for file in "${THEME_FILES[@]}"; do check "init wrote $file" has_file "$file"; done
check "init wrote every theme file exactly as init.json serves it" \
  node "$HELPERS/theme-content.mjs" "$APP" "$LOGS/init.json"
check "@stylexjs/unplugin is a devDependency at the registry's pin" \
  node "$HELPERS/installed.mjs" "$APP" "$LOGS/init.json" dev
check "@stylexjs/stylex and the fonts are dependencies at the registry's pins" \
  node "$HELPERS/installed.mjs" "$APP" "$LOGS/init.json" prod

echo "-> manual setup"
node "$HELPERS/setup.mjs" "$APP" >"$LOGS/setup.log" 2>&1

THEME_DIGEST="$(digest "${THEME_FILES[@]}")"

if [[ -n "${REGISTRY_COMPONENTS:-}" ]]; then
  read -ra COMPONENTS <<<"$REGISTRY_COMPONENTS"
else
  # shellcheck disable=SC2207
  COMPONENTS=($(curl -fsSL "$BASE_URL/r/registry.json" | node -e 'let s="";process.stdin.on("data",(d)=>(s+=d)).on("end",()=>console.log(JSON.parse(s).items.filter((i)=>i.type==="registry:ui").map((i)=>i.name).join(" ")))'))
fi
run add shadcn add "${COMPONENTS[@]/#/@arene/}" --yes

for name in "${COMPONENTS[@]}" input input-group sheet tooltip; do
  check "add wrote src/components/ui/$name.tsx" has_file "src/components/ui/$name.tsx"
done
for name in state-styles field-state spacing; do
  check "add wrote src/lib/$name.ts" has_file "src/lib/$name.ts"
done
check "add left the theme files untouched" test "$(digest "${THEME_FILES[@]}")" = "$THEME_DIGEST"
check "add neither wrote nor mentioned a theme file" log_names_none add "${THEME_FILES[@]}"
check "add skipped no file and asked about none" log_lacks add "Skipped|already exists|overwrite\?"
check "add created no literal @/ folder at the project root" bash -c "! test -e '$APP/@'"
check "add wrote no Tailwind config or CSS variables" bash -c \
  "! ls '$APP'/tailwind.config.* >/dev/null 2>&1 && ! grep -Eq '@theme|@tailwind|--radius:' '$APP/src/styles/theme.css'"
check "every component served with \"use client\" was written with it" \
  node "$HELPERS/use-client.mjs" "$APP" "$BASE_URL"

run diff shadcn add @arene/button --diff src/components/ui/button.tsx
check "add --diff reports no changes for an untouched button.tsx" bash -c \
  "grep -Fq 'button.tsx (skip)' '$LOGS/diff.log' && grep -Fq 'No changes' '$LOGS/diff.log' && ! grep -Eq '\((create|overwrite|update)\)|Formatting-only|No file matching' '$LOGS/diff.log'"

TOKENS="src/theme/tokens.stylex.ts"
RETHEME="// arene-e2e: a retheme add --overwrite must keep"
cp "$APP/$TOKENS" "$WORK/tokens.before.ts"
printf '%s\n' "$RETHEME" >>"$APP/$TOKENS"
run overwrite shadcn add @arene/button --overwrite --yes
check "add @arene/button --overwrite kept the edit to $TOKENS" grep -Fq "$RETHEME" "$APP/$TOKENS"
check "add @arene/button --overwrite neither wrote nor mentioned a theme file" \
  log_names_none overwrite "${THEME_FILES[@]}"
cp "$WORK/tokens.before.ts" "$APP/$TOKENS"
check "the theme files are back as init wrote them" \
  test "$(digest "${THEME_FILES[@]}")" = "$THEME_DIGEST"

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
import { Text } from "@/components/ui/text"
import { Grid } from "@/components/ui/grid"
import { Container } from "@/components/ui/container"

export default function App() {
  return (
    <main>
      <Container><Grid minWidth="narrow" gap={4}><Text size="sm">Projects</Text></Grid></Container>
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
            <DialogDescription>From the arene registry.</DialogDescription>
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
check "compiled tokens resolve to real values" node "$HELPERS/compiled-css.mjs" "$APP/dist/assets"

cp "$APP/components.json" "$WORK/components.rewritten.json"
cp "$WORK/components.served.json" "$APP/components.json"
run reinit shadcn add "$BASE_URL/r/init.json" --yes
cp "$WORK/components.rewritten.json" "$APP/components.json"
check "re-running init skips all $INIT_FILES identical files" log_has reinit "Skipped $INIT_FILES files"
check "re-running init asked about no existing file" log_lacks reinit "already exists|overwrite\?"
check "re-running init left the theme files untouched" \
  test "$(digest "${THEME_FILES[@]}")" = "$THEME_DIGEST"
