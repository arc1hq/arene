# Tooltip

Decisions behind `src/base/tooltip.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

The one popup that carries an arrow.

- `TooltipContent` is inverted (`color.foreground` on `color.background`), the one popup that is, so it takes neither shared surface from `theme/states.ts`: it labels a control that usually sits on the popover fill. It reads `transitionStatus` and `side` for its enter and exit styles, and adds an `instant` conditional style (`0s`) from the `state.instant` Base UI sets when a tooltip opens straight from a neighbour in the same provider, or on focus or dismiss
- The arrow's cross-axis position is Base UI's, written inline; the component sets only the main-axis offset per `state.side` in `arrowSides`. shadcn overrides the cross axis to `50%` with `!important` and re-centres with a translate; carbon leaves Base UI's value, which already accounts for `align`
- `TooltipProvider` defaults `delay` to `0`, as shadcn's does, and is mounted once around the app in `__root.tsx`. A trigger's own `delay` is read only when the provider sets none
- The keyboard-shortcut example composes `Kbd` in the content; the tooltip itself knows nothing about it. carbon has no RTL story, so the logical sides in `arrowSides` take the LTR physical style
