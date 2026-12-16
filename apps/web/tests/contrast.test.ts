import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import test from "node:test"
import { contrastRatio, parseTokens } from "../src/lib/token-source"

const read = (path: string) => readFile(new URL(path, import.meta.url), "utf8")

const tokens = parseTokens(await read("../../../packages/ui/src/theme/tokens.stylex.ts"))
const surfaces = ["background", "card", "popover"]
const statusInks = ["destructiveInk", "infoInk", "successInk", "warningInk", "tipInk"]
const on = (fg: string, bgs: string[]) => bgs.map((bg) => [fg, bg] as const)

const sets = [
  {
    minimum: 4.5,
    pairs: [
      ...on("foreground", ["background", "card", "keyBg"]),
      ["popoverForeground", "popover"],
      ...on("mutedForeground", [...surfaces, "muted", "tray", "sidebar"]),
      ["primaryForeground", "primary"],
      ["secondaryForeground", "secondary"],
      ...statusInks.flatMap((ink) => on(ink, surfaces)),
    ],
  },
  {
    minimum: 3,
    pairs: [
      ...on("ring", surfaces),
      ...on("choiceEdge", ["background", "card"]),
      ...on("choiceHoverEdge", ["background", "card"]),
    ],
  },
]

for (const scheme of ["light", "dark"] as const) {
  for (const { minimum, pairs } of sets) {
    test(`pairs reach ${minimum}:1 in ${scheme}`, () => {
      for (const [fg, bg] of pairs) {
        const ratio = contrastRatio(tokens, fg, bg, scheme)
        assert.ok(ratio >= minimum, `${fg} on ${bg} is ${ratio.toFixed(2)}:1 in ${scheme}`)
      }
    })
  }
}
