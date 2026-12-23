export const siteConfig = {
  name: "arene",
  title: "arene: a react design system on base ui and stylex",
  description:
    "An opinionated React design system built on Base UI and StyleX. Every component is a source file you add to your project and own.",
  url: "https://www.arene.style",
  ogImage: {
    path: "/og.png",
    width: 1200,
    height: 630,
    alt: "arene: an opinionated design system on base ui and stylex",
  },
  org: { name: "arc1", url: "https://arc1.io" },
  xHandle: "@rds_agi",
  license: "https://github.com/arc1hq/arene/blob/main/LICENSE",
  socials: {
    github: "https://github.com/arc1hq/arene",
    x: "https://x.com/rds_agi",
  },
}

export const docsGroupOrder = ["", "Guides", "Foundations", "Components", "Utilities"]

export const docsUngroupedLabel = "Get started"

export const docsEntrySlug = "installation"
export const docsEntryPath = `/docs/${docsEntrySlug}`

export const installationPath = "/docs/installation"

export const docMarkdownPath = (slug: string) => `/docs/${slug}.md`

export const llmsTxtPath = "/llms.txt"
export const homeMarkdownPath = "/index.md"
export const llmsFullTxtPath = "/llms-full.txt"

export const changelogFeedPath = "/changelog.xml"

export type NavItem = {
  label: string
  to?: "/docs" | "/changelog" | "/studio"
  splat?: string
  activePrefix: string
}

export const navItems: NavItem[] = [
  { label: "Docs", to: "/docs", activePrefix: "/docs" },
  { label: "Changelog", to: "/changelog", activePrefix: "/changelog" },
  { label: "Theme toggle", to: "/studio", activePrefix: "/studio" },
]

export function activeNavItem(pathname: string) {
  let best: NavItem | undefined
  for (const item of navItems) {
    if (!pathname.startsWith(item.activePrefix)) continue
    if (!best || item.activePrefix.length > best.activePrefix.length) best = item
  }
  return best
}

export const registryNamespace = "@arene"
export const registryDir = "/r"
export const registryItemPath = (name: string) => `${registryDir}/${name}.json`
export const registryInitItem = "init"
export const registryTokensPath = `${registryDir}/tokens.json`

export const installMethods = [
  { value: "command", label: "Command" },
  { value: "manual", label: "Manual" },
] as const

export type InstallMethod = (typeof installMethods)[number]["value"]
