import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import test from "node:test"
import { findToken, milliseconds, parseTokens, pickTokens } from "../src/lib/token-source"

const tokens = parseTokens(
  await readFile(
    new URL("../../../packages/ui/src/theme/tokens.stylex.ts", import.meta.url),
    "utf8",
  ),
)
const interop = await readFile(new URL("../../../packages/ui/interop.css", import.meta.url), "utf8")
const states = await readFile(
  new URL("../../../packages/ui/src/theme/states.ts", import.meta.url),
  "utf8",
)

test("every exit duration is three quarters of its entry", () => {
  const durations = pickTokens(tokens, "duration")
  const exits = durations.filter(({ name }) => name.endsWith("Exit"))
  assert.ok(exits.length > 0)
  for (const exit of exits) {
    const entry = durations.find(({ name }) => name === exit.name.slice(0, -"Exit".length))
    assert.ok(entry, `duration.${exit.name} has no entry duration`)
    assert.equal(milliseconds(exit.value), milliseconds(entry.value) * 0.75, exit.name)
  }
})

test("every exit the components read has its token", () => {
  for (const name of ["fadeExit", "modalExit", "sheetExit", "drawerExit"]) {
    findToken(tokens, "duration", name)
  }
})

test("popups leave on duration.fadeExit and ease.exit", () => {
  const popupExit = /popupExit: \{(.*?)\n {2}\},/s.exec(states)?.[1] ?? ""
  assert.match(popupExit, /default: duration\.fadeExit,/)
  assert.match(popupExit, /"@media \(prefers-reduced-motion: reduce\)": "0s"/)
  assert.match(popupExit, /transitionTimingFunction: ease\.exit,/)
})

test("the drawer's exit fallbacks in interop.css match the tokens", () => {
  const duration = findToken(tokens, "duration", "drawerExit").value
  const ease = findToken(tokens, "ease", "exit").value
  assert.ok(interop.includes(`var(--arene-drawer-exit-duration, ${duration})`), duration)
  assert.ok(interop.includes(`var(--arene-drawer-exit-ease, ${ease})`), ease)
})
