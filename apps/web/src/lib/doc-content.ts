import { use, useEffect, useSyncExternalStore, type ComponentType } from "react"
import type { TOCItemType } from "fumadocs-core/toc"
import type { MDXComponents } from "mdx/types"
import { notFound } from "@tanstack/react-router"
import { slugFromFile } from "@/lib/docs"

type DocBody = {
  default: ComponentType<{ components?: MDXComponents }>
  toc: TOCItemType[]
}

const importers = new Map(
  Object.entries(
    import.meta.glob<DocBody>("../../content/docs/**/*.mdx", { query: { collection: "docs" } }),
  ).map(([file, load]) => [slugFromFile(file), load] as const),
)

type Store = {
  loaded: Map<string, DocBody>
  stale: Map<string, DocBody>
  pending: Map<string, Promise<DocBody>>
  listeners: Set<() => void>
  version: number
}

const hot = import.meta.hot
const store: Store = hot?.data.store ?? {
  loaded: new Map(),
  stale: new Map(),
  pending: new Map(),
  listeners: new Set(),
  version: 0,
}
if (hot) {
  for (const [slug, body] of store.loaded) store.stale.set(slug, body)
  store.loaded.clear()
  store.pending.clear()
  hot.data.store = store
}

export function loadDocContent(slug: string): Promise<DocBody> {
  const body = store.loaded.get(slug)
  if (body) return Promise.resolve(body)

  let promise = store.pending.get(slug)
  if (!promise) {
    const load = importers.get(slug)
    if (!load) throw notFound()
    promise = load().then((loaded) => {
      store.loaded.set(slug, loaded)
      store.stale.delete(slug)
      store.version++
      for (const listener of store.listeners) listener()
      return loaded
    })
    store.pending.set(slug, promise)
  }
  return promise
}

export function preloadDocContent(pathname: string) {
  const slug = /^\/docs\/(.+?)\/?$/.exec(pathname)?.[1]
  if (!slug || !importers.has(slug)) return
  return loadDocContent(slug).then(
    () => {},
    () => {},
  )
}

const subscribe = (listener: () => void) => {
  store.listeners.add(listener)
  return () => store.listeners.delete(listener)
}
const getVersion = () => store.version

export function useDocContent(slug: string) {
  useSyncExternalStore(subscribe, getVersion, getVersion)
  const fresh = store.loaded.get(slug)
  const previous = store.stale.get(slug)

  useEffect(() => {
    if (!fresh && previous) void loadDocContent(slug)
  }, [slug, fresh, previous])

  const body = fresh ?? previous ?? use(loadDocContent(slug))
  return { toc: body.toc, Content: body.default }
}
