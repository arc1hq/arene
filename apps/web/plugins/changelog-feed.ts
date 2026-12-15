import { changelogFeedPath, siteConfig } from "../src/config/site"
import { changeKinds, type Release } from "../src/lib/changelog"

const CHANGELOG_PATH = "/changelog"

const escape = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")

const inline = (value: string) =>
  escape(value)
    .split("`")
    .map((part, index) => (index % 2 === 1 ? `<code>${part}</code>` : part))
    .join("")

const timestamp = (date: string) => `${date}T00:00:00Z`

function content(release: Release, absolute: (pathname: string) => string) {
  const groups = changeKinds.flatMap(({ value, label }) => {
    const changes = release.changes.filter((change) => change.kind === value)
    if (changes.length === 0) return []
    const items = changes.map((change) => {
      const text = inline(change.text)
      const href = change.doc ? `/docs/${change.doc}` : change.page
      const linked = href ? `<a href="${absolute(href)}">${text}</a>` : text
      const migration = change.kind === "breaking" ? `<p>${inline(change.migration)}</p>` : ""
      return `<li>${linked}${migration}</li>`
    })
    return [`<h3>${label}</h3><ul>${items.join("")}</ul>`]
  })
  return `<p>${escape(release.summary)}</p>${groups.join("")}`
}

export function changelogFeed(releases: Release[], siteUrl: string) {
  const absolute = (pathname: string) => new URL(pathname, siteUrl).href
  const page = absolute(CHANGELOG_PATH)
  const updated = releases
    .map(({ date }) => date)
    .sort()
    .at(-1)
  if (!updated) throw new Error("the changelog has no releases to put in a feed")

  const entries = releases.map((release) => {
    const url = `${page}#${release.id}`
    return [
      "  <entry>",
      `    <id>${escape(url)}</id>`,
      `    <title>${escape(release.title)}</title>`,
      `    <link rel="alternate" type="text/html" href="${escape(url)}"/>`,
      `    <published>${timestamp(release.date)}</published>`,
      `    <updated>${timestamp(release.date)}</updated>`,
      `    <summary>${escape(release.summary)}</summary>`,
      `    <content type="html">${escape(content(release, absolute))}</content>`,
      "  </entry>",
    ].join("\n")
  })

  return [
    '<?xml version="1.0" encoding="utf-8"?>',
    '<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">',
    `  <id>${escape(page)}</id>`,
    `  <title>${escape(`${siteConfig.name} changelog`)}</title>`,
    `  <link rel="self" type="application/atom+xml" href="${escape(absolute(changelogFeedPath))}"/>`,
    `  <link rel="alternate" type="text/html" href="${escape(page)}"/>`,
    `  <updated>${timestamp(updated)}</updated>`,
    `  <author><name>${escape(siteConfig.org.name)}</name><uri>${escape(siteConfig.org.url)}</uri></author>`,
    ...entries,
    "</feed>",
    "",
  ].join("\n")
}
