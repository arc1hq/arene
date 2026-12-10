# Progress

- With `value={null}` Base UI writes no inline width, so `indeterminate` supplies a 25% bar. The sweep moves `inset-inline-start` from `-25%` to `100%` rather than a `translateX`, because a transform has no writing-direction form and the inset follows the track's direction. Both percentages are the track's width, so the bar starts one bar-width before the start edge and ends past the far one.
- `ProgressValue` with no `format` prints `value / 100` as a percent. That is Base UI's default, so a caller adds no `%` of its own and passes `format` for anything else.
