# Pagination

Decisions behind `src/base/pagination.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

`src/base/pagination.tsx` is shadcn's anatomy with one substitution: the link
is an `a` wearing `buttonStyles`, not a `Button` rendering an `a`.

- Base UI's `Button` writes `role="button"` onto whatever `render` gives it,
  which takes the link role away along with middle click and open-in-new-tab.
  `PaginationLink` therefore spreads `buttonStyles.base`, `pressable`, the
  `outline`/`ghost` variant and the size onto a `useRender` anchor, the way the
  Button page's "As link" example does, and takes a router link through
  `render`. It sets `data-variant` and `data-size` itself, since no `Button`
  is there to do it
- `PaginationPrevious` and `PaginationNext` tighten the chevron's side with
  `buttonStyles.iconStart[size]` / `iconEnd[size]`, the same inset a `Button`
  with `iconPosition` gets. shadcn forces `pl-1.5!` there; matching carbon's
  own button wins over matching shadcn's pixel
- The word beside the chevron is `display: none` below `breakpoints.sm`, which
  was added for it (`40rem`, Tailwind's `sm`). The breakpoints file had started
  at `md`
- `PaginationEllipsis` is `aria-hidden` with no `sr-only` text. shadcn nests a
  visually hidden "More pages" inside the hidden span, where nothing reads it
- The nav is `width: 100%` with centred content, as in shadcn. The icons-only
  demo sets `width: "auto"` through `xstyle` so a `justify="between"` row can
  push the two links to the edge
