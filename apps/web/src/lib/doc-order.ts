import { docsGroupOrder } from "../config/site"

type Orderable = { title: string; order: number; group?: string }

export const byOrder = (a: Orderable, b: Orderable) =>
  a.order - b.order || a.title.localeCompare(b.title)

function groupRank(group: string) {
  const index = docsGroupOrder.indexOf(group)
  return index === -1 ? docsGroupOrder.length : index
}

export function docSections<T extends Orderable>(docs: T[]): [group: string, items: T[]][] {
  const sections = new Map<string, T[]>()
  for (const doc of [...docs].sort(byOrder)) {
    const key = doc.group ?? ""
    const group = sections.get(key)
    if (group) group.push(doc)
    else sections.set(key, [doc])
  }
  return [...sections].sort(([a], [b]) => groupRank(a) - groupRank(b) || a.localeCompare(b))
}
