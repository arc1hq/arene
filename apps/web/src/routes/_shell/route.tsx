import { useLayoutEffect, type CSSProperties } from "react"
import { createFileRoute, Outlet } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { Container } from "@ui/base/container"
import { SidebarInset, SidebarProvider } from "@ui/base/sidebar"
import { space, width } from "@ui/theme/tokens.stylex"
import { DocsSidebar } from "@/components/docs-sidebar"
import { SiteHeader } from "@/components/site-header"
import { shell, shellQuery } from "@/styles/tokens.stylex"

const railWidth: CSSProperties & { "--carbon-sidebar-width": string } = {
  "--carbon-sidebar-width": "15rem",
}

const styles = stylex.create({
  inset: {
    minWidth: 0,
    overflowX: "clip",
    paddingTop: shell.headerHeight,
    containerType: "inline-size",
  },
  content: {
    position: "relative",
    maxWidth: { default: width.xl3, [shellQuery.toc]: "64rem" },
    paddingBlockStart: space.s10,
    paddingBlockEnd: space.s24,
  },
})

export const Route = createFileRoute("/_shell")({ component: SiteShell })

function SiteShell() {
  useLayoutEffect(() => {
    document.documentElement.removeAttribute("data-sidebar-restore")
  }, [])

  return (
    <SidebarProvider style={railWidth}>
      <SiteHeader />
      <DocsSidebar />
      <SidebarInset xstyle={styles.inset}>
        <Container xstyle={styles.content}>
          <Outlet />
        </Container>
      </SidebarInset>
    </SidebarProvider>
  )
}
