# Toolbar

- ToolbarToggle composes the unstyled Toolbar.Button around Toggle. Navigation belongs to the toolbar and the toggle keeps the only StyleX merge, including its pressed fill and inherited ToggleGroup sizing. Composing two styled buttons would concatenate competing atomic classes.
- The bar is `states.well` with no border, at `radius.xl`: a default-size button's `radius.lg` plus the `s1` inset, so the corners nest. Ghost buttons on it take `itemHighlightBg` for hover and for an open menu, because the ghost hover and `--carbon-menu-open-bg` are `muted`, the well's own fill. Toggles get the same through `ToggleGroupContext`'s `onWell`, which the root publishes because `ToolbarToggle`'s only style merge belongs to Toggle.
- Disabled state is applied to each control, not the bar or group, so opacity is applied once. Base UI keeps disabled controls focusable by default.
