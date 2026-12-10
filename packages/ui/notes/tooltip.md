# Tooltip

- The content does not merge `states.popupSurface`, so it stands out from controls that sit on the popover fill. It is inverted in light mode only: inverted in dark it was near-white and glared, so dark uses a raised gray (`oklch(0.3 0 0)`) with `shadow.rim`, written as colour-level `light-dark()` pairs because a whole `box-shadow` cannot be one. The arrow takes the fill but no rim, since a rim on the rotated square would draw a line across the body.
- `instant` zeroes the transition when Base UI sets `state.instant`: opening straight from a neighbour in the same provider, on focus, or on dismiss.
- The arrow's cross-axis position is Base UI's inline value, which already accounts for `align`. shadcn overrides it to `50%` with `!important` and re-centres with a translate; arene sets only the main-axis offset per side.
