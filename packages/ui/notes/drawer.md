# Drawer

Decisions behind `src/base/drawer.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

Base UI's `Drawer` is a gesture rather than a dialog on its side. The popup tracks a finger, and the numbers that place it are live CSS variables Base UI writes as it drags.

- Direction and axis live on the root, so `DrawerContext` publishes `swipeDirection`, the axis derived from it, `modal`, and whether snap points are set. shadcn keys all four directions off `data-[swipe-direction=*]` on the popup, which StyleX has no selector for. Everything the component already knows becomes a conditional style instead, and shadcn's `--drawer-content-height` / `--drawer-content-width` indirection disappears with it
- What has to stay a custom property is the arithmetic that only resolves at paint time. `--carbon-drawer-x` and `-y` fold Base UI's `--drawer-swipe-movement-*` and `--drawer-snap-point-offset` together with the stack offset, and the whole lot lands in one `transform`. The stack variables (`--carbon-drawer-peek`, `--carbon-drawer-stack-step`, and the four derived from them) are how far a covered drawer scales back and peels down; they read `--nested-drawers` and `--drawer-frontmost-height`, which only Base UI can count
- The installed `DrawerPopup.State` exposes `swiping`, `nestedDrawerOpen` and
  `nestedDrawerSwiping` as well as `transitionStatus`. Its closed transform,
  zero-duration tracking, dimming, clipping and frozen stack height therefore
  merge in the popup callback. The backdrop exposes only `open` and
  `transitionStatus`, so its `[data-swiping]` rule remains in `interop.css`
- Swipe release timing remains in `interop.css` for popup and backdrop. The
  velocity is only available as `--drawer-swipe-strength`, and the backdrop
  still needs CSS for gesture timing. Keeping the shared release rule there
  preserves the existing gesture precedence. The reduced-motion rule overrides
  the release clock there too
- Popup state that a **child** reads goes the marker route: `drawerPopup` in `markers.stylex.ts` plus `stylex.when.ancestor()`. That helper only accepts a selector starting with `:` or `[`, so the compound is written `:not([data-nested-drawer-swiping])[data-nested-drawer-open]`, with the `:not()` first
- Slot names are shadcn's, and they do not line up with the dialog's. The box that moves is `data-slot="drawer-popup"`; the inner box that clips and scrolls is `data-slot="drawer-content"`. The React part named `DrawerContent` renders both, and reaches the second through `bodyProps`
- The popup carries no padding, unlike the dialog's. `DrawerHeader` and `DrawerFooter` own theirs, and a body between them needs its own `VStack`. The edge is `shadow.popupLifted`'s hairline ring, not a border. It runs round all four sides, but the `::after` bleed strip is a child and paints over the ring on the side it meets, so a swipe that overshoots the viewport shows more drawer rather than a seam; the other two off-screen sides sit just past the viewport. A floated drawer (`--carbon-drawer-inset`) gets the full ring for free
- `ease.decelerate` was added for this component. 450ms of `ease.standard` across a whole viewport reads as a lurch. The scrim and the covered drawer's fade run the same curve so the three stay in step
