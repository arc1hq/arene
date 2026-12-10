# Command

- Base UI filters the `items` prop, never static children, so `Command` requires `items` and renders rows from function children.
- Put `CommandEmpty` before `CommandList`, not inside it, because the list is a `listbox`.
- `CommandEmpty` is a live region Base UI needs mounted, so it can't be hidden. It renders nothing when there is a match, and `:empty` removes its padding.
- `CommandDialog` aligns the viewport to the start with a `33vh` top inset, so the panel stays put while the filter changes the list's height.
- Below `md` the dialog fills the screen. A centred panel sat in the bottom half of a phone, where the keyboard opens over the list. Its height and top come from `visualViewport`, because `100dvh` doesn't shrink for the iOS keyboard and iOS pans the page.
- The list cap is `--arene-command-list-height`, which the dialog sets to `none` below `md`. A context or selector would also work, but the variable keeps `CommandList` usable outside the dialog. A caller that sets the variable through `xstyle` replaces the dialog's value with every condition, so it has to restate `none` below `md` or the phone list stops short of the screen.
- `CommandInput` takes `children` for a Cancel button at the end of the field. A full-screen panel has no outside to tap, and a corner `X` would overlap the field.
- Items are Autocomplete items, so there is no selected state. An item's `onClick` fires on a pointer click and on Enter while highlighted, so that is where a consumer closes the dialog.
- `CommandDialog` opens and closes with no transition on the panel or the overlay. A palette is opened from the keyboard to type into straight away, and the dialog's fade and scale read as lag.
- `CommandInput` sets `aria-expanded`: Base UI leaves it off an inline Autocomplete, and a `combobox` without it is invalid ARIA. The list is always shown, so it is always `true`.
- `CommandSeparator` is `role="none"` with no `aria-orientation`. A `listbox` may own only options and groups, and the groups already carry the boundary in their labels.
