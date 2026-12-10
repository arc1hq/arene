# Checkbox

- The tick is Base UI's `Indicator`, not a background image, so it can animate out: Base UI keeps it mounted through the exit and reports `transitionStatus`.
- `states.invalidRing` merges before `checked`, so a ticked invalid box keeps the primary fill and shows the destructive border and halo. This works because `checked` sets `--arene-border-color`, never `borderColor`.
- The hit area is widened with `::after` rather than a wrapper element, because a wrapper would move what neighbours align to.
- The corner is `radius.sm`. `radius.xs` (`0.125rem`) is too square on a 16px box.
- shadcn hides the control's ring inside a focused choice card with `:has()`, which is off the browser floor. `FieldLabel` paints its own ring from React state, so a keyboard-focused card shows both.
- Hover darkens the edge one step with a local `choiceHoverEdge`. `color.fieldHoverEdge` is lighter than `choiceEdge` in light mode, so it would have faded the edge below 3:1 on hover. The radio and the switch carry the same value.
