# Radio Group

- The item merges `states.keyChoice` after `states.key` because the key's own faint edge doesn't hold a 1rem circle; the input's edge and fill do.
- `keyChecked` switches `--carbon-key-surface` instead of writing `boxShadow`. It merges after `invalidRing`, and a `boxShadow` there would drop the destructive halo.
- Inside a `FieldLabel` choice card, a keyboard-focused item shows its own ring and the card's. shadcn hides the item's with `group-has-[:focus-visible]`, which needs `:has()`.
