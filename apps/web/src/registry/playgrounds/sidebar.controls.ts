import { choice, definePlayground, icon, jsx, snippet, toggle, ui } from "../../lib/playground"

const items = [
  ["House", "Home"],
  ["Tray", "Inbox"],
  ["Gear", "Settings"],
] as const

export default definePlayground({
  controls: {
    variant: choice(["sidebar", "floating", "inset"], { fallback: "sidebar" }),
    side: choice(["left", "right"], { fallback: "left" }),
    collapsible: choice(["offcanvas", "icon", "none"], { fallback: "offcanvas" }),
    defaultOpen: toggle({
      fallback: true,
      when: ({ collapsible }) => collapsible !== "none",
    }),
  },
  code: ({ variant, side, collapsible, defaultOpen }) => {
    const sidebar = jsx(
      "Sidebar",
      { side, collapsible },
      jsx(
        "SidebarContent",
        {},
        jsx(
          "SidebarGroup",
          {},
          jsx("SidebarGroupLabel", {}, "Workspace"),
          jsx(
            "SidebarMenu",
            {},
            ...items.map(([glyph, label]) =>
              jsx(
                "SidebarMenuItem",
                {},
                jsx(
                  "SidebarMenuButton",
                  { isActive: label === "Home" || undefined, tooltip: label },
                  `<${glyph}Icon aria-hidden="true" />`,
                  jsx("span", {}, label),
                ),
              ),
            ),
          ),
        ),
      ),
    )
    return snippet(
      [
        ...items.map(([glyph]) => icon(glyph)),
        ui(
          "sidebar",
          "Sidebar",
          "SidebarContent",
          "SidebarGroup",
          "SidebarGroupLabel",
          "SidebarInset",
          "SidebarMenu",
          "SidebarMenuButton",
          "SidebarMenuItem",
          "SidebarProvider",
          "SidebarTrigger",
        ),
        ui("stack", "VStack"),
      ],
      jsx(
        "SidebarProvider",
        { variant, defaultOpen },
        side !== "right" && sidebar,
        jsx(
          "SidebarInset",
          {},
          jsx(
            "VStack",
            { align: side === "right" ? "end" : "start", padding: 3 },
            "<SidebarTrigger />",
          ),
        ),
        side === "right" && sidebar,
      ),
    )
  },
})
