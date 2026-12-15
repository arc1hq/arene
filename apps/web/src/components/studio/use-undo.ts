import { useEffect, useState } from "react"

type Stack<T> = { past: T[]; future: T[]; at: number }

export function useUndo<T>(present: T, apply: (value: T) => void, enabled: boolean) {
  const [stack, setStack] = useState<Stack<T>>({ past: [], future: [], at: 0 })

  const change = (next: T) => {
    const now = performance.now()
    setStack((current) => ({
      past: now - current.at < 500 ? current.past : [...current.past, present].slice(-100),
      future: [],
      at: now,
    }))
    apply(next)
  }

  const undo = () => {
    const previous = stack.past.at(-1)
    if (previous === undefined) return
    setStack({ past: stack.past.slice(0, -1), future: [present, ...stack.future], at: 0 })
    apply(previous)
  }

  const redo = () => {
    const [next, ...future] = stack.future
    if (next === undefined) return
    setStack({ past: [...stack.past, present], future, at: 0 })
    apply(next)
  }

  useEffect(() => {
    if (!enabled) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.altKey) return
      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || target.closest("textarea, input:not([type=range])"))
      ) {
        return
      }
      const key = event.key.toLowerCase()
      if (key === "z") {
        event.preventDefault()
        if (event.shiftKey) redo()
        else undo()
      } else if (key === "y") {
        event.preventDefault()
        redo()
      }
    }
    addEventListener("keydown", onKeyDown)
    return () => removeEventListener("keydown", onKeyDown)
  })

  return {
    change,
    clear: () => setStack({ past: [], future: [], at: 0 }),
    undo,
    redo,
    canUndo: stack.past.length > 0,
    canRedo: stack.future.length > 0,
  }
}
