const STORAGE_KEY = "carbon-search-recent"
const LIMIT = 5
const DOC_PREFIX = "/docs/"

export function recentSlugs(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]")
    return Array.isArray(value) ? value.filter((slug) => typeof slug === "string") : []
  } catch {
    return []
  }
}

export function rememberVisit(pathname: string) {
  if (!pathname.startsWith(DOC_PREFIX)) return
  const slug = pathname.slice(DOC_PREFIX.length).replace(/\/$/, "")
  if (!slug) return
  try {
    const next = [slug, ...recentSlugs().filter((entry) => entry !== slug)].slice(0, LIMIT)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {}
}
