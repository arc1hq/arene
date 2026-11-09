# Scroll Area

Decisions behind `src/base/scroll-area.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

`src/base/scroll-area.tsx` is Base UI's `ScrollArea`: a real `overflow: scroll`
box with the native bar hidden and a positioned `Scrollbar` drawn beside it.

- Base UI writes the layout inline: `position: relative` and the corner size on
  the root, `overflow: scroll` and the `--scroll-area-overflow-*` distances on
  the viewport, `position: absolute` plus the inset on each bar, and the thumb's
  length as a `--scroll-area-thumb-*` variable. The component styles what is
  left: a bar's cross-axis size and padding, the thumb's colour and rounding,
  the viewport's ring. shadcn's `h-full` on the vertical bar is dropped on
  purpose. Base UI sets `top: 0` and `bottom: var(--scroll-area-corner-height)`,
  and a height beside them over-constrains the box so the bar runs under the
  corner
- `ScrollArea` renders Base UI's `Content` part around its children, which
  shadcn's port leaves out. It carries `min-width: fit-content` and a
  `ResizeObserver`, so a list that filters or grows moves the thumb without a
  scroll event
- A bar is unmounted while its axis does not overflow, so `ScrollArea` always
  renders a vertical bar and a consumer adds the horizontal one. During SSR
  nothing has been measured, so the prerendered HTML has no bar and the
  viewport is `tabindex="-1"` until the first layout effect runs
- The inner-side gutter is padding (`paddingInlineStart: 2`), not shadcn's
  transparent border. Base UI subtracts a bar's padding along its own axis when
  it sizes the thumb and never looks at the cross axis, so the two are the same
  to the maths; padding says what the pixel is for
- `viewportProps` reaches the element that scrolls: a `ref` for programmatic
  scrolling, `onScroll`, or the `scroll-fade-y` hook class from `interop.css`.
  The root only frames it
- The focus ring is `states.focusRing`, on the viewport because that is what
  takes focus, with `border-radius: inherit` so the halo follows the frame's
  corner. The shared ring also colours a border and the viewport has none,
  since the frame is the consumer's and sits on the root, so only the halo
  paints here. That is why `box-shadow` is the whole transition
- The shadcn RTL section is dropped, as elsewhere
