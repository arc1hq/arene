# Scroll Area

- The vertical bar takes no `height` (shadcn has `h-full`). Base UI sets `top: 0` and `bottom: var(--scroll-area-corner-height)` inline, and a height beside them over-constrains the box so the bar runs under the corner.
- `ScrollArea` renders Base UI's `Content` part, which shadcn's port leaves out. Its `ResizeObserver` moves the thumb when a list filters or grows without a scroll event.
- Base UI unmounts a bar while its axis doesn't overflow and starts with both axes hidden. The prerendered HTML has no bar and the viewport is `tabindex="-1"` until the first measure.
- Base UI subtracts a bar's padding along its own axis when it sizes the thumb and ignores the cross axis, so the 2px cross-axis gutter doesn't change the thumb's length.
- The viewport has no border, so `states.focusRing` only paints its halo there, which is why `box-shadow` is the only transitioned property.
