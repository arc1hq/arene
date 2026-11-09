# Navigation Menu

Decisions behind `src/base/navigation-menu.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

`src/base/navigation-menu.tsx` is Base UI's `NavigationMenu`: one popup for the
whole bar, which every item's `Content` is shown inside in turn. Most of what the
file decides is where each piece of state is read from.

- `NavigationMenu` renders the portal, positioner, popup and viewport after its
  children, as shadcn's root does, and forwards `side`, `sideOffset`, `align` and
  `alignOffset` to the positioner. `popupProps` reaches the popup surface, which
  is where a consumer caps a tall menu with `--available-height`
- Every enter and exit is a **conditional style**, not a rule in `interop.css`.
  Base UI hands the popup's and each content's state callbacks
  `transitionStatus`, and the content's `activationDirection` beside it, and
  `stateStyles` returns both callbacks from one list of styles. The slide a
  panel takes depends on the status and the direction at once (entering from
  the left is `translateX(-50%)`, leaving toward the left is `translateX(50%)`),
  so a `slide` map plus an `opposite` lookup replaces what would be eight
  attribute rules. The toast is the precedent
- Base UI writes the geometry inline: `--positioner-width`/`-height` and
  `--available-width` on the positioner, `--popup-width`/`-height` on the
  popup. The component names `width` and `height` in the popup's transition
  because the popup resizing to the next panel is the whole point; the
  positioner transitions `top, left, right, bottom` and drops to `0s` when
  Base UI flags the move as `instant`
- The hover bridge is a `::before` on the positioner, stretched ten pixels
  toward the trigger by a per-side style. It covers the `sideOffset` gap so the
  pointer can cross from trigger to popup without leaving the positioner, which
  is what Base UI hit-tests to keep the menu open. Ten, not eight, so collision
  nudges do not open a crack
- `orientation` lives on the root and the list has to flip, so
  `NavigationMenuOrientationContext` carries it down; a vertical menu also
  defaults `side` to `right`. `NavigationMenuContentContext` is `true` inside a
  panel, and a link there merges `states.popupItem`: the popup's
  `--carbon-popup-radius` less the content's `s1` padding, which is the whole
  inset, since the viewport adds none. That replaces shadcn's
  `in-data-[slot=navigation-menu-content]`
- The open trigger and the current link wear the highlighted row
  (`color.itemHighlightBg` plus its inset ring), the same mark a dropdown row
  and an open menu button carry. Both halves travel as
  `--carbon-nav-current-bg` / `--carbon-nav-current-ring`, read by the box's
  own `backgroundColor` and by `styles.surface`, rather than written as a flat
  style. A top-level link wears `navigationMenuStyles.trigger` as its `xstyle`,
  merged last, and a flat current style would lose its `backgroundColor` and
  `boxShadow` to it. `surface` sits after `states.focusRing` so the focus halo
  is appended to the ring instead of replacing it
- `navigationMenuStyles.trigger` on a `NavigationMenuLink` is how a top-level
  link matches its neighbours; it replaces shadcn's `navigationMenuTriggerStyle()`.
  The link's padding is written as longhands so the trigger's `paddingBlock`
  wins the merge and the 32px height holds
- The trigger is `space.s8` tall, not shadcn's `h-9`, so a menu bar lines up
  with the buttons beside it. The chevron is `space.s3`, off the icon scale on
  purpose, and rotates from `state.open` on Base UI's `Icon` part
- There is no `NavigationMenuIndicator` and no arrow. shadcn's indicator is
  Radix's arrow rendered through Base UI's `Icon` part, which is the trigger's
  chevron here; the page says so. The RTL section is dropped as elsewhere, and
  the `inline-start`/`inline-end` bridge entries take the LTR physical style
