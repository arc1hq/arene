# Command

Decisions behind `src/base/command.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

`Command` is the combobox's sibling primitive rendered inline; it does not use `cmdk`.

- `Command` is `Autocomplete.Root inline open` with `autoHighlight="always"` and `keepHighlight`, which is the command-palette recipe in Base UI's own docs. Base UI filters the `items` prop, never static children, so a `Command` takes `items` and renders from function children; `CommandGroup` wraps a function child in a `Collection` for you. `CommandEmpty` sits before `CommandList` rather than inside it, since the list is a `listbox`
- `CommandEmpty` is a live region Base UI needs mounted, so it cannot be hidden. It renders no children when there is a match, and `:empty` folds the padding away
- `CommandDialog` pins the dialog viewport to `alignItems: start` plus a `33vh` top inset, so the panel stays put as the filter changes the list's height.
- Below `md`, `CommandDialog` fills the screen instead. The centred panel with its `33vh` inset sat in the bottom half of a phone, right where the keyboard opens, so the list was hidden behind it. The panel's height comes from `visualViewport` (`--carbon-visual-viewport-height`, plus `--carbon-visual-viewport-top` for when iOS pans the page), because `100dvh` doesn't shrink for the iOS keyboard. Those variables are only read inside `maxMd` conditions, and the desktop values are restated at `md`. A `null` at `md` would not cancel the mobile default, so desktop would get the mobile height
- The list's `18rem` cap is `--carbon-command-list-height`. The dialog sets it to `none` below `md`, and the list's `flexGrow` fills the panel. A context or a selector would do the same job, but a variable keeps `CommandList` usable outside the dialog
- `CommandInput` takes `children` so a consumer can put a Cancel button at the end of the field. A full-screen panel has no outside to tap, and an `X` in the corner would overlap the field
- The search field and the rows take nested radii: `--carbon-command-radius` on the root (`radius.xl`) less the two `s1` insets between the root's edge and theirs, the root's padding and the wrapper's or the group's. Before, the dialog bumped its rows to `radius.lg` through a variable of its own and the field kept the input group's `radius.lg`, and both read rounder than the frame they sat in
- `Command`'s list items are Autocomplete items, so there is no selected state and no tick. An item's `onClick` fires on a pointer click and on Enter while highlighted, which is where a consumer closes the dialog

- The inline `Autocomplete` panel has no positioned popup or enter/exit state. `CommandDialog` delegates motion to `DialogContent`, whose state callbacks own the dialog end states; there is no separate command animation rule
