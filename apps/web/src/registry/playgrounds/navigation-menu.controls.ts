import { choice, definePlayground, expr, jsx, snippet, toggle, ui } from "../../lib/playground"

const menus = [
  [
    "Guides",
    [
      ["/docs/installation", "Installation"],
      ["/docs/styling", "Styling"],
      ["/docs/theming", "Theming"],
    ],
  ],
  [
    "Components",
    [
      ["/docs/components/tabs", "Tabs"],
      ["/docs/components/tooltip", "Tooltip"],
      ["/docs/components/progress", "Progress"],
    ],
  ],
] as const

export default definePlayground({
  controls: {
    orientation: choice(["horizontal", "vertical"], { fallback: "horizontal" }),
    side: choice(["top", "bottom", "left", "right", "inline-start", "inline-end"], {
      fallback: "bottom",
      when: ({ orientation }) => orientation === "horizontal",
    }),
    align: choice(["start", "center", "end"], { fallback: "start" }),
    disabled: toggle(),
  },
  code: ({ disabled, ...props }) =>
    snippet(
      [
        ui(
          "navigation-menu",
          "NavigationMenu",
          "NavigationMenuContent",
          "NavigationMenuItem",
          "NavigationMenuLink",
          "NavigationMenuList",
          "NavigationMenuTrigger",
          "navigationMenuStyles",
        ),
      ],
      jsx(
        "NavigationMenu",
        props,
        jsx(
          "NavigationMenuList",
          {},
          ...menus.map(([label, links]) =>
            jsx(
              "NavigationMenuItem",
              {},
              jsx(
                "NavigationMenuTrigger",
                { disabled: label === "Components" ? disabled : undefined },
                label,
              ),
              jsx(
                "NavigationMenuContent",
                {},
                ...links.map(([href, title]) => jsx("NavigationMenuLink", { href }, title)),
              ),
            ),
          ),
          jsx(
            "NavigationMenuItem",
            {},
            jsx(
              "NavigationMenuLink",
              { href: "/changelog", xstyle: expr("navigationMenuStyles.trigger") },
              "Changelog",
            ),
          ),
        ),
      ),
    ),
})
