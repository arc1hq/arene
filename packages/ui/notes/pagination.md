# Pagination

- `PaginationLink` is a `useRender` anchor wearing `buttonStyles`, not a `Button` rendering an `a`. Base UI's `Button` writes `role="button"` onto a non-native element, which takes away the link role, middle click and open-in-new-tab. With no `Button` there, the link sets `data-variant` and `data-size` itself.
- `PaginationEllipsis` is `aria-hidden` with no visually hidden text. shadcn nests "More pages" inside the hidden span, where nothing reads it.
