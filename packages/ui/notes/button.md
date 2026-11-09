# Button

- The edge is the button's own 1px border, not a 0.5px ring. A ring sits outside the box, so a raised button looked larger than an outline one of the same size.
- The focused `boxShadow` appends `shadow.ring` to the variant's shadow instead of replacing it. A variant that wrote its own `boxShadow` would otherwise drop `states.focusRing`'s `:focus-visible` entry.
- `secondary` sets `backgroundOrigin: border-box`. From the padding box its gradient repeats under the top border as a grey line.
- The gloss sheen is a `::before` layer because a gradient can't transition and opacity can. Both pseudo-elements sit at `inset: -1px` to cover the border, and `isolation: isolate` keeps their `z-index: -1` inside the button.
- The press is `translateY`, never `scale()`, which blurs the label.
- `buttonStyles.base` is `[styles.base, states.focusRing]` and leaves out `pressable` and `gloss`. Parts outside this file build buttons from the maps (grep `buttonStyles.base`), so the ring has to travel with `base`, while the press and the sheen stay opt-in. `stylex.props()` flattens the nested array with the same precedence as separate arguments.
- The group's `:nth-child` corner values read `--carbon-button-radius`, so a small group gets small corners. A `null` there would emit nothing and leave the default `0`.
- `--carbon-border-color` inherits. A control nested in an outline button that merges `states.focusRing` without setting the variable shows the button's border colour at rest.
- `backgroundClip: "padding-box"` is on `outline` only. On `base` it clipped every fill inside the transparent border and left a white strip beside a group separator.
