# Hover Card

Decisions behind `src/base/hover-card.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

- `HoverCard` is Base UI's `PreviewCard`, not a popover. Its popup reads Base UI's `transitionStatus` and resolved `side` for its enter and exit styles.
