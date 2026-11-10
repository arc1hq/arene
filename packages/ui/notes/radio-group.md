# Radio Group

- Inside a `FieldLabel` choice card, a keyboard-focused item shows its own ring and the card's. shadcn hides the item's with `group-has-[:focus-visible]`, which needs `:has()`.
- The radio is flat, the same material as the checkbox. It used to be a raised key with a glossy checked fill and a shadowed dot, which made the two controls in one form look like different materials.
- `states.invalidRing` merges before `checked`, so a selected invalid radio keeps the primary fill and shows only the destructive ring. This works because `choiceChecked` sets `--carbon-border-color`, never `borderColor`.
