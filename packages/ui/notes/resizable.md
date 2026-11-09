# Resizable

- `react-resizable-panels` writes the group's `height`, `width`, `overflow` and flex layout inline, and inline beats atomic classes. `xstyle` on a group can add a frame or a `minHeight` but not a `height`; the docs page says to pass `style` for that.
- A panel is two elements: an outer flex item the library sizes and an inner scroll box. The library puts `className` and `style` on the inner one, so `xstyle` lands there too, while `data-slot="resizable-panel"` stays on the outer.
- The handle reads the group's orientation from `ResizableContext`. The separator's own `aria-orientation` is the opposite word (`"vertical"` in a horizontal group), and StyleX can't read it anyway.
- Hover and drag colour come from the `data-separator` rule in `interop.css`, not a StyleX `:hover`. The library hit-tests a region at least `resizeTargetMinimumSize` wide (10px fine, 20px coarse) around the 1px line, writes `hover`/`active` from that test and sets the cursor from it, so only the attribute lights the line where it can actually be grabbed. shadcn's 4px `::after` hit area is dropped for the same reason.
- The line is `background-color: currentColor`, so that rule and the focus style only change `color`, and the `color` transition animates the fill.
- The group's inline `overflow: hidden` clips the ends of the focus outline. That is expected; the bar spans the group.
