# Marker

- The separator variant draws its lines as `aria-hidden` spans styled with `separatorStyles`, rather than `::before` and `::after`, so the line colour and thickness stay whatever Separator ships. A `Separator` element was used first: it put `role="separator"` and `data-slot="separator"` on lines that are only decoration, and a labelled divider is announced by its text. The lines are `span`s so a separator marker rendered as a `button` or `a` keeps valid phrasing content.
- shadcn sets the separator label to `flex: none`. Here it keeps the default shrink, so a label wider than the row wraps, centred, and the lines collapse to nothing instead of the label overflowing.
