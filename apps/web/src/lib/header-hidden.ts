import { useSyncExternalStore } from "react"

let hidden = false
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function setHeaderHidden(next: boolean) {
  if (next === hidden) return
  hidden = next
  for (const listener of listeners) listener()
}

export function useHeaderHidden() {
  return useSyncExternalStore(
    subscribe,
    () => hidden,
    () => false,
  )
}
