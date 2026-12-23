import { useLayoutEffect, type CSSProperties } from "react"
import { createFileRoute, Outlet } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { Container } from "@ui/base/container"
import { SidebarInset, SidebarProvider } from "@ui/base/sidebar"
import { color, layer, leading, radius, shadow, space, text, width } from "@ui/theme/tokens.stylex"
import { DocsSidebar } from "@/components/docs-sidebar"
import { SiteHeader } from "@/components/site-header"
import { shell, shellQuery } from "@/styles/tokens.stylex"

const railWidth: CSSProperties & { "--arene-sidebar-width": string } = {
  "--arene-sidebar-width": "15rem",
}

const styles = stylex.create({
  skip: {
    position: "fixed",
    insetBlockStart: space.s2,
    insetInlineStart: space.s2,
    zIndex: layer.popup,
    paddingInline: space.s3,
    paddingBlock: space.s2,
    borderRadius: radius.lg,
    backgroundColor: color.surfaceContainerHigh,
    color: color.foreground,
    boxShadow: shadow.popup,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 500,
    outlineStyle: "none",
    transform: { default: "translateY(-200%)", ":focus-visible": "none" },
  },
  inset: {
    minWidth: 0,
    overflowX: "clip",
    paddingTop: shell.headerHeight,
    containerType: "inline-size",
  },
  content: {
    position: "relative",
    maxWidth: { default: width.xl3, [shellQuery.toc]: "none" },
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
      <a href="#content" {...stylex.props(styles.skip)}>
        Skip to content
      </a>
      <SiteHeader />
      <DocsSidebar />
      <SidebarInset id="content" xstyle={styles.inset}>
        <Container xstyle={styles.content}>
          <Outlet />
        </Container>
      </SidebarInset>
    </SidebarProvider>
  )
}
