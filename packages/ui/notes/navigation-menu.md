# Navigation Menu

- The hover bridge is a `::before` on the positioner reaching `s1_5` (6px) toward the trigger. Base UI hit-tests the positioner to keep the menu open, so the bridge covers the 4px `sideOffset` gap; the extra 2px keeps a collision nudge from opening a crack. Change the default offset and change the bridge with it.
- The open trigger and the current link get their highlight through `--arene-nav-current-bg` and `--arene-nav-current-ring`, read by the box's own `backgroundColor` and by `styles.surface`. A top-level link takes `navigationMenuStyles.trigger` as its `xstyle`, merged last, and a flat current style would lose its `backgroundColor` and `boxShadow` to it.
- `surface` comes after `states.rowFocusRing` and owns `boxShadow`, so it restates the row ring on `:focus-visible` after the current ring instead of replacing it. `rowFocusRing` still supplies the transparent outline that forced colours paint.
- The popup fades and scales on `duration.fade` like every other popup, but its `width` and `height` glide on `duration.panel` and `ease.decelerate`, as does the positioner between triggers: that motion shows which trigger is active.
- A link inside a panel merges `states.popupItem`, the popup radius less `s1`. That only nests because the content's padding is `s1` and the viewport adds none; change one and change the other.
- There is no `NavigationMenuIndicator` and no arrow. shadcn's indicator is what Base UI's `Icon` part covers, and here that part is the trigger's chevron.
