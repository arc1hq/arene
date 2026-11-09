# Progress

- With `value={null}` Base UI writes no inline width, so `indeterminate` supplies a 25% bar. Its sweep ends at `translateX(400%)` because a transform percentage is the bar's own width, and four bar widths reach the track's far edge.
- `ProgressValue` with no `format` prints `value / 100` as a percent. That is Base UI's default, so a caller adds no `%` of its own and passes `format` for anything else.
