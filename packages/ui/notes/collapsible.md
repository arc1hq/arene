# Collapsible

- The trigger publishes open state as an inherited `--carbon-collapsible-open` (`0` or `1`) that the chevron styles multiply into a rotation. A variable reaches any descendant of the trigger, and it survives `render={<Button />}` because Base UI merges the class into the rendered element.
- The padding goes on an inner element because a `height: 0` box still draws its padding.
- Keep space around the panel inside it. A parent's `gap` or the panel's own margin stays while the height runs to zero, then drops when Base UI unmounts the panel, so the close ends with a jump.
- Match `transitionStatus` against `"starting"` and `"ending"` explicitly. Collapsible enables Base UI's `"idle"` status for an open panel, so a truthiness check would collapse it at rest.
