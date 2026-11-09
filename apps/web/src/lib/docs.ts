import { notFound } from "@tanstack/react-router"

import { docsUngroupedLabel } from "@/config/site"
import { byOrder, docSections } from "@/lib/doc-order"

const CONTENT_ROOT = "../../content/docs/"

export type DocMeta = {
  title: string
  description: string
  order: number
  group?: string
  slug: string
}

const frontmatters = import.meta.glob<DocMeta>("../../content/docs/**/*.mdx", {
  query: { collection: "docs", only: "frontmatter" },
  import: "frontmatter",
  eager: true,
})

export function slugFromFile(file: string) {
  return file.slice(file.indexOf(CONTENT_ROOT) + CONTENT_ROOT.length).replace(/\.mdx$/, "")
}

const docs: DocMeta[] = Object.entries(frontmatters)
  .map(([file, frontmatter]) => ({ ...frontmatter, slug: slugFromFile(file) }))
  .sort(byOrder)

export function findDoc(slug: string) {
  const doc = docs.find((entry) => entry.slug === slug)
  if (!doc) throw notFound()
  return doc
}

const readingOrder = docSections(docs).flatMap(([, items]) => items)

export function adjacentDocs(slug: string) {
  const index = readingOrder.findIndex((entry) => entry.slug === slug)
  if (index === -1) return {}
  return { prev: readingOrder[index - 1], next: readingOrder[index + 1] }
}

export type DocGroup = { group: string; label: string; items: DocMeta[] }

export function docGroups(): DocGroup[] {
  return docSections(docs).map(([group, items]) => ({
    group,
    label: group || docsUngroupedLabel,
    items,
  }))
}
