import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import test from "node:test"
import { contrastRatio, parseTokens, tokenLightness } from "../src/lib/token-source"

const read = (path: string) => readFile(new URL(path, import.meta.url), "utf8")

const tokens = parseTokens(await read("../../../packages/ui/src/theme/tokens.stylex.ts"))
const raised = ["surface", "surfaceContainer", "surfaceContainerHigh", "surfaceContainerHighest"]
const surfaces = ["surfaceContainerLowest", "surfaceContainerLow", ...raised]
const statusInks = ["destructiveInk", "infoInk", "successInk", "warningInk", "tipInk"]
const on = (fg: string, bgs: string[]) => bgs.map((bg) => [fg, bg] as const)

const sets = [
  {
    minimum: 4.5,
    pairs: [
      ...on("foreground", surfaces),
      ...on("mutedForeground", [...surfaces, "muted", "secondary"]),
      ["primaryForeground", "primary"],
      ["secondaryForeground", "secondary"],
      ...statusInks.flatMap((ink) => on(ink, surfaces)),
    ],
  },
  {
    minimum: 3,
    pairs: [
      ...on("ring", raised),
      ...on("choiceEdge", ["surface", "surfaceContainer", "surfaceContainerHigh"]),
      ...on("choiceHoverEdge", ["surface", "surfaceContainer", "surfaceContainerHigh"]),
    ],
  },
]

test("each surface is lighter than the one below it in dark, and never darker in light", () => {
  const lightness = (name: string, scheme: "light" | "dark") => tokenLightness(tokens, name, scheme)
  for (const [index, name] of surfaces.entries()) {
    const below = surfaces[index - 1]
    if (!below) continue
    assert.ok(lightness(name, "dark") - lightness(below, "dark") >= 0.019, `${name} on ${below}`)
    assert.ok(lightness(name, "light") >= lightness(below, "light"), `${name} on ${below}`)
  }
})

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
