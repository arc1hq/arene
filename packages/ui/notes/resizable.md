# Resizable

Decisions behind `src/base/resizable.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

`src/base/resizable.tsx` wraps `react-resizable-panels` v4, the one component
not on Base UI. The library owns layout, hit testing and the cursor; the file
styles the handle and gets out of the way.

- The library writes the group's `display`, `flex-direction`, `width: 100%`,
  `height: 100%` and `overflow: hidden` inline, and a panel's `flex-basis` and
  `flex-grow`. Inline beats every atomic class, so `xstyle` on a group can add
  a frame or a `minHeight`, never a `height`; the docs page says to use `style`
  for that. A panel is two elements, an outer flex item the library sizes and
  an inner scroll box, and the library puts `className` and `style` on the
  inner one. `xstyle` follows them there; `data-slot="resizable-panel"` is on
  the outer
- Orientation lives on the group and the handle has to know it, so
  `ResizableContext` publishes it and `handleStyles`/`gripStyles` are keyed by
  the **group's** orientation. The library writes the separator's own
  `aria-orientation`, which is the opposite word (`"vertical"` in a horizontal
  group), and StyleX cannot read it anyway
- Hover and drag colour are a rule in `interop.css` keyed on `data-separator`,
  not a StyleX `:hover`. The library hit-tests the pointer against a region at
  least `resizeTargetMinimumSize` (10px fine, 20px coarse) wide around the 1px
  line, writes `"hover"`/`"active"` from that test, and sets the page cursor
  from the same test, so the attribute is the only thing that lights the line
  exactly where it can be grabbed. shadcn's 4px `::after` hit area is dropped
  for the same reason: the DOM box is not what gets hit-tested
- The line paints `currentColor`, so that one `color` change on the handle
  recolours it without a marker or a child rule. `color` is the one property
  StyleX lets travel, and the `background-color: currentColor` re-resolves per
  frame, so the `duration.color` transition animates the fill too
- The grip is a flat pill (`background` fill, `border` hairline), 6px across,
  and does not follow the line's hover colour: it is the thing you take hold
  of, not a thicker stretch of the line. It was the slider's raised thumb for a
  while; on a resize handle the drop was decoration, and in dark mode the white
  thumb fill was too loud. Focus still reads, as the 5px ring
  bar the thumb sits in
- Focus is a 2px `outline` in `color.ring` with no offset plus `color: ring`,
  so the two rails and the line read as one 5px bar. The group's inline
  `overflow: hidden` clips the outline's ends, which is fine: the bar spans the
  group anyway
- The shadcn RTL section is dropped. The library has no direction handling of
  its own, and carbon has no RTL guide to point at
