# Select

Decisions behind `src/base/select.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

A Base UI `Select` under the shared popup surface, `states.popupSurface`,
merged ahead of the popup's own box. Three things the file does that the menu
does not.

- The popup does not scroll. It is a column flex box capped at
  `--available-height`, and `SelectPrimitive.List` inside it is the scroller,
  which Base UI already makes it (`store.state.listElement ?? popupRef`) with
  its own inline `overflow-y: auto`. The component adds only `minHeight: 0` so
  the flex item can shrink to the cap. The scroll arrows are
  `position: absolute` against the popup at `top: 0` / `bottom: 0`, and an
  absolutely positioned child of a scroll container travels with the content,
  so the arrows stay pinned only because the popup itself never scrolls. They
  take the `color.popover` fill to hide the items scrolling under them. The
  scroller was first chosen for the translucent surface's blur, which sat on
  the popup's `::before`; the surfaces are opaque now, and the arrows are what
  keep the structure
- `alignItemWithTrigger` (on by default, as in shadcn and Base UI) lays the
  popup over the trigger so the selected item covers the trigger's text. Base
  UI reports that placement as `data-side="none"` on the popup. It skips the
  overlap on touch and when there is no room for it, and those keep a real
  side. Scaling that overlapped popup from `0.95` would slide the item off the
  text it is meant to cover, so the `slide.none` style sets `transform: none`
  during both transition end states and the popup fades in place. It reads
  Base UI's resolved `state.side`, not the prop, so touch and no-room cases
  keep their slide.
  shadcn turns the animation off entirely for the same reason
- The popup inset lives on `SelectGroup` (`padding: space.s1`), not the popup,
  as in shadcn. A `SelectSeparator` between two groups therefore runs edge to
  edge and needs no margin of its own: the two group paddings either side of
  it add up to the rhythm the dropdown separator gets from `marginBlock`. The
  cost is that an item outside any group sits flush to the popup edge, which
  is why the docs tell a reader to wrap items in a group even without a label
- `SelectValue` is `display: block` with `text-overflow: ellipsis`, not the
  flex box shadcn uses. `text-overflow` only clips the inline content of a
  block container; in a flex container the text becomes an anonymous flex
  item and the ellipsis never appears
- The trigger is `states.fieldSurface` with its fill respelled in
  `triggerFill` to add the hover, `fieldHoverBg` in `select.tsx`: one step off
  white in light mode (`buttonSecondaryBg`), `input` at 50% in dark. The field's fill is
  white now, so the old transparent light half would have read as the field
  disappearing under the pointer
- The popup sets `--carbon-popup-radius` and items merge `states.popupItem`.
  The inset that radius subtracts is `SelectGroup`'s padding, not the popup's,
  which is the same `s1`
