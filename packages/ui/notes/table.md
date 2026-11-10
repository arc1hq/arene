# Table

- The raised panel is `tbody::before`, behind the rows (`zIndex: -1`, contained by `isolation` on the table). Nothing may wrap a table section, not every engine paints a section's own `border-radius` and `box-shadow`, and a wrapper would take the header into the panel too. It needs `position: relative` on a `tbody`; Safari has not been checked by eye.
- `border-collapse` is `separate` with zero spacing, and the row seam is each body cell's bottom border. A collapsed cell ignores `border-radius`, and the first and last rows must round their hover fill into the panel's corners.
- A row can't round its own background, so a body row publishes its fill, seam width and corner radii as `--carbon-table-*` variables from its own `:hover`, `:first-child` and `:last-child`, and the cells paint them. No ancestor selector is needed.
- The tray's `s1` padding is room for the panel's shadow, so the scroller's overflow clip falls outside it.
- `TableHead` and `TableCell` omit the legacy HTML `align` attribute. Intersected with carbon's `align` union, its type narrows to the one value they share.
- `selected` sets `--carbon-table-row-bg` to a flat fill, which replaces the hover entry, so a selected row stays put under the pointer. It is a prop rather than an `xstyle` because a style with only custom properties does not type as `StyleXStyles`.
