import { createFileRoute, redirect } from "@tanstack/react-router"
import { docsEntrySlug } from "@/config/site"

export const Route = createFileRoute("/_shell/docs/")({
  beforeLoad: () => {
    throw redirect({ to: "/docs/$", params: { _splat: docsEntrySlug }, replace: true })
  },
})
