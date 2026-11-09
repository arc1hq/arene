# Navigation Menu

- The hover bridge is a `::before` on the positioner reaching `s2_5` (10px) toward the trigger. Base UI hit-tests the positioner to keep the menu open, so the bridge covers the 8px `sideOffset` gap; the extra 2px keeps a collision nudge from opening a crack.
- The `inline-start` and `inline-end` bridge entries use the LTR physical sides.
- The open trigger and the current link get their highlight through `--carbon-nav-current-bg` and `--carbon-nav-current-ring`, read by the box's own `backgroundColor` and by `styles.surface`. A top-level link takes `navigationMenuStyles.trigger` as its `xstyle`, merged last, and a flat current style would lose its `backgroundColor` and `boxShadow` to it.
- `surface` comes after `states.focusRing` so the focus halo is appended to the current ring instead of replacing it.
- A link inside a panel merges `states.popupItem`, the popup radius less `s1`. That only nests because the content's padding is `s1` and the viewport adds none; change one and change the other.
- There is no `NavigationMenuIndicator` and no arrow. shadcn's indicator is what Base UI's `Icon` part covers, and here that part is the trigger's chevron.
