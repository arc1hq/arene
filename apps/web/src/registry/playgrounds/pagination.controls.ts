import { choice, definePlayground, jsx, snippet, toggle, ui } from "../../lib/playground"

const directionSizes = {
  icon: undefined,
  "icon-xs": "xs",
  "icon-sm": "sm",
  "icon-lg": "lg",
} as const

const item = (child: string) => jsx("PaginationItem", {}, child)

export default definePlayground({
  controls: {
    size: choice(["icon", "icon-xs", "icon-sm", "icon-lg"], { fallback: "icon" }),
    isActive: toggle({ initial: true }),
    disabled: toggle(),
  },
  code: ({ size, isActive, disabled }, values) => {
    const directionSize = directionSizes[values.size]
    return snippet(
      [
        ui(
          "pagination",
          "Pagination",
          "PaginationContent",
          "PaginationEllipsis",
          "PaginationItem",
          "PaginationLink",
          "PaginationNext",
          "PaginationPrevious",
        ),
      ],
      jsx(
        "Pagination",
        {},
        jsx(
          "PaginationContent",
          {},
          item(jsx("PaginationPrevious", { href: "#", size: directionSize, disabled })),
          item(jsx("PaginationLink", { href: "#", size, isActive }, "1")),
          item(jsx("PaginationLink", { href: "#", size }, "2")),
          item(jsx("PaginationLink", { href: "#", size }, "3")),
          item("<PaginationEllipsis />"),
          item(jsx("PaginationNext", { href: "#", size: directionSize })),
        ),
      ),
    )
  },
})
