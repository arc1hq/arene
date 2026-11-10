# Install tabs

- The `h2` right before the tabs is moved inside them by `remarkRegistrySource`
  (`adoptHeading`), so heading and switch share a wrapping flex row. An
  absolutely positioned switch cannot wrap and overlaps the heading on a narrow
  column. The heading stays a real `h2`, so the TOC and its anchor still work.
- Inside that row the `h2` drops its typeset margins and the tabs root takes the
  heading's top margin instead, in `globals.css`. Typeset and StyleX sit in
  layers that order differently in dev and in the production build, so only an
  unlayered rule gives the same spacing in both.
- Both panels are `keepMounted`, so the Manual source is in the prerendered
  HTML. The stored tab is read after mount; an unknown stored value falls back
  to the first method, because it would otherwise leave both panels hidden.
- The panel resets `fontSize` and `lineHeight` to `inherit`: `TabsContent` sets
  `text.sm` for UI panels, and here typeset owns the prose size.
- The labels live in `installMethods` in `site.ts` because the Markdown export
  writes them too and plugins cannot import `.tsx`.
- The method switch is `InstallMethodSwitch`, not carbon's `TabsList`. Base UI's `Tabs.Indicator` measures the active tab on every change, and an icon that appeared only on the active tab changed both tabs' widths during the move. The switch keeps Base UI's list and tabs for keyboard and ARIA, and draws its own pill.
- Every tab reserves its icon's slot, so no tab ever changes width. A hidden icon has opacity 0, and the label of an inactive tab is shifted half a slot to sit centred. Both are transforms, so switching never lays anything out.
- At rest the pill is an absolutely positioned grid item placed in the active tab's column, so CSS alone sizes it and the prerendered HTML is exact. It needs an explicit `span 1` end: an absolutely positioned item with an `auto` end line stretches to the container's padding edge. Being absolute, it never contributes to the column sizes.
- A change is a FLIP: the effect reads the old and the new tab's boxes once, starts the pill at the old box with no transition, then lets it transition to the new one. `width` is cleared on `transitionend` so the pill follows its cell again. With reduced motion the effect returns early and the pill jumps.
- A hidden icon waits on the side facing the active tab (`iconWaitsEnd` left of it, `iconWaitsStart` right of it), so the incoming icon slides in from the pill's side and the outgoing one leaves after it.
