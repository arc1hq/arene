import type { Plugin } from "vite"

export function assertResolvedTokens(css: string) {
  const defined = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1]))
  const unresolved = new Set(
    [...css.matchAll(/var\(\s*(--x[a-z0-9]+)\s*[,)]/g)]
      .map((match) => match[1])
      .filter((name) => !defined.has(name)),
  )
  if (unresolved.size > 0) {
    throw new Error(`Unresolved StyleX tokens: ${[...unresolved].join(", ")}`)
  }
}

export function stylexTokenCheck(): Plugin {
  return {
    name: "carbon:stylex-token-check",
    enforce: "post",
    generateBundle(_, bundle) {
      const css = Object.values(bundle)
        .filter((entry) => entry.type === "asset" && entry.fileName.endsWith(".css"))
        .map((entry) => (entry.type === "asset" ? String(entry.source) : ""))
        .join("\n")
      assertResolvedTokens(css)
    },
  }
}
