import { useEffect, useState } from "react"

type Highlight = typeof import("./highlight-code").highlightCode

let loaded: Highlight | undefined

export async function loadHighlighter() {
  loaded ??= (await import("./highlight-code")).highlightCode
  return loaded
}

export function useHighlighter() {
  const [highlight, setHighlight] = useState<Highlight | null | undefined>(() => loaded)
  useEffect(() => {
    if (highlight !== undefined) return
    let live = true
    void loadHighlighter().then(
      (loader) => {
        if (live) setHighlight(() => loader)
      },
      () => {
        if (live) setHighlight(null)
      },
    )
    return () => {
      live = false
    }
  }, [highlight])
  return highlight
}
