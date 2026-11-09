import { createFileRoute } from "@tanstack/react-router"
import { NotFound } from "@/components/not-found"
import { siteConfig } from "@/config/site"

export const Route = createFileRoute("/404")({
  head: () => ({
    meta: [
      { title: `Page not found — ${siteConfig.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: NotFound,
})
