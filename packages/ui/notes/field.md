# Field

- shadcn's field keys layout on `:has()`. Here `Field` and `FieldLabel` scan their direct `children` for a `FieldContent` or a `Field`, the same test as `:has(> …)`. The element has to be a direct child: wrapped in anything else, it isn't found.
- `orientation="responsive"` reads the `field-group` container that `FieldGroup` declares. Outside a group there is no container and the field stays vertical. A parent can't size a child, so a stretching control takes the exported `fieldStyles.control`.
- The choice card's `checked` is a prop on `FieldLabel` because the label can't see the control. Its focus ring is React state from the bubbled `focus` event, gated on `:focus-visible`; `:focus-within` would paint on a mouse click.
- The card keeps a transparent 1px border at rest so the selected edge and the ring don't move the content. `states.ring` writes `boxShadow` outright, so `cardFocused` is merged after it and re-spells the lift (`--carbon-field-card-surface`) with the ring appended.
- Selection is an edge, not a tint. A primary-tinted fill was a few percent off white and didn't read as chosen.
- `FieldSeparator` hides the line behind its label with `color.background`, so it is only right on the page surface. On a card or tray, override the content's background.
- `FieldStateContext` exists because Base UI doesn't export its field context hook. It forces `valid: false` when `invalid` is set, since Base UI reports `valid: null` for a disabled field.
- Base UI's `Field.Root` `invalid` prop doesn't change `ValidityState`, so `Field.Error` with no `match` stays hidden on an `invalid` field. `FieldError` therefore passes an explicit `match` when it has `errors` or content on an invalid, enabled field, and leaves a caller's `match` and Base UI's native messages alone.
- Links inside `FieldDescription` are styled from `interop.css` (`:where([data-slot="field-description"]) a`).
