import { useEffect, useState } from "react"

type Highlight = typeof import("./highlight-code").highlightCode

let loaded: Highlight | undefined

export async function loadHighlighter() {
  loaded ??= (await import("./highlight-code")).highlightCode
  return loaded
}

export function useHighlighter() {
  const [highlight, setHighlight] = useState(() => loaded)
  useEffect(() => {
    if (highlight) return
    let live = true
    void loadHighlighter().then((loader) => {
      if (live) setHighlight(() => loader)
    })
    return () => {
      live = false
    }
  }, [highlight])
  return highlight
}
