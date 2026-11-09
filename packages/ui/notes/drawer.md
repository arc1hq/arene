# Drawer

- Swipe direction is a root prop, and shadcn styles the four directions off `data-[swipe-direction=*]` on the popup, which StyleX can't select. `DrawerContext` carries direction, axis, `modal` and whether snap points are set down to the parts, which pick conditional styles from it.
- The popup's swiping, nested-open and nested-swiping styles merge in its state callback. The backdrop's state has only `open` and `transitionStatus`, so its `[data-swiping]` rule stays in `interop.css`.
- The release duration also stays in `interop.css`, for popup and backdrop together, because it scales with `--drawer-swipe-strength`, which exists only as a CSS variable. The file is unlayered, so the rule beats the StyleX `transitionDuration`; its reduced-motion twin sits beside it.
- `stylex.when.ancestor()` only accepts a selector starting with `:` or `[`, so the nested-open compound is written `:not([data-nested-drawer-swiping])[data-nested-drawer-open]`, `:not()` first.
- Slot names follow shadcn and don't match the dialog's. `drawer-popup` is the box that moves; `drawer-content` is the inner box that clips and scrolls. `DrawerContent` renders both and reaches the inner one through `bodyProps`.
- The `::after` bleed strip is a child of the popup, so it paints over the `shadow.popupLifted` ring on the side it meets. A swipe that overshoots the viewport shows more drawer instead of a seam.
- Motion uses `ease.decelerate`. 450ms of `ease.standard` across a whole viewport reads as a lurch. The scrim and the covered drawer's fade use the same curve so all three stay in step.
