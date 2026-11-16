import { createFileRoute } from "@tanstack/react-router"
import { AssemblyStage } from "@/components/assembly/stage"
import { siteConfig } from "@/config/site"
import { absoluteUrl, homeStructuredData } from "@/lib/page-head"

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: siteConfig.title },
      { property: "og:title", content: siteConfig.title },
      { name: "twitter:title", content: siteConfig.title },
      { "script:ld+json": homeStructuredData },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/") }],
  }),
  component: AssemblyStage,
})
