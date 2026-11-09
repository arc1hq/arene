# Toggle

- Pressed off a well is a flat `pressedBg` fill with no shadow or extra edge. A raised white key read as no state on a white page, and an inner shade looked heavy. On a well the pressed toggle is the raised key, since the grey well makes the white key read.
- `pressed` merges after the variant so it replaces the whole `backgroundColor`, hover condition included, and hovering a selected toggle keeps the fill. It zeroes `--carbon-button-highlight` and `-drop` so a joined group's flat shadow draws nothing on it.
- On a well the ghost hover is `muted`, nearly the well's own fill, so a ghost toggle there hovers with `itemHighlightBg`. That style merges before `pressed` so pressed still wins.
