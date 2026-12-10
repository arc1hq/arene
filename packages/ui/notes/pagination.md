# Pagination

- `PaginationLink` is a `useRender` anchor wearing `buttonStyles`, not a `Button` rendering an `a`. Base UI's `Button` writes `role="button"` onto a non-native element, which takes away the link role, middle click and open-in-new-tab. With no `Button` there, the link sets `data-variant` and `data-size` itself.
- `PaginationEllipsis` is `aria-hidden` with no visually hidden text. shadcn nests "More pages" inside the hidden span, where nothing reads it.
- Below `sm` the previous and next words are visually hidden rather than `display: none`, so the link's accessible name is always its `text`. A fixed English `aria-label` used to replace the word, and a translated `text` was then read in English.
- A disabled link has no `href` and `tabIndex={-1}`. An anchor has no `disabled`, and `-1` keeps it focusable. The next link is disabled on the last page while it often has focus, and it keeps that focus; Tab skips it afterwards.
