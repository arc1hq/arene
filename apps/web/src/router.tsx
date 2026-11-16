import { createRouter as createTanStackRouter } from "@tanstack/react-router"
import { routeTree } from "./routeTree.gen"

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,

    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    hydrate: () =>
      window.location.pathname === "/"
        ? import("@/components/assembly/director").then(({ boot }) => boot())
        : import("@/lib/doc-content").then(({ preloadDocContent }) =>
            preloadDocContent(window.location.pathname),
          ),
  })

  return router
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
