# Tooltip

- The content is inverted and does not merge `states.popupSurface`, so it stands out from controls that sit on the popover fill.
- `instant` zeroes the transition when Base UI sets `state.instant`: opening straight from a neighbour in the same provider, on focus, or on dismiss.
- The arrow's cross-axis position is Base UI's inline value, which already accounts for `align`. shadcn overrides it to `50%` with `!important` and re-centres with a translate; carbon sets only the main-axis offset per side.
- `arrowSides` maps `inline-start` and `inline-end` to LTR physical offsets.
