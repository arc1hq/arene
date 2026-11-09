# Toolbar

- `ToolbarToggle` renders `Toggle` through the unstyled `Toolbar.Button`, so the toolbar owns navigation and `Toggle` keeps the only StyleX merge. Two styled buttons composed together would concatenate competing atomic classes.
- Ghost buttons on the bar hover with `itemHighlightBg`, because the ghost hover is `muted`, nearly the well's own fill. Toggles can't take that from the toolbar's styles, since their only merge is inside `Toggle`, so the root publishes `onWell` through `ToggleGroupContext` instead.
- Each control applies the disabled dim, not the bar or a group, so the opacity applies once.
