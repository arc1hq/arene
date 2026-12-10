# Combobox

- `ComboboxInput` renders Base UI's `Combobox.InputGroup` part as our `InputGroup`. Base UI anchors the popup to that part when it exists, so the popup matches the frame's width, addons included. shadcn anchors to the bare `<input>` and corrects with `alignOffset={-28}`.
- `ComboboxChips` needs the `useComboboxAnchor` ref passed to both it and `ComboboxContent`, because Base UI has no chips-aware anchor.
- `ComboboxClear` renders before the trigger in the addon. `interop.css` hides the chevron with the sibling rule `[data-slot="combobox-clear"] ~ [data-slot="combobox-trigger"]`.
- Base UI gives the chevron `aria-haspopup` and `aria-expanded`, which the open-menu rule in `interop.css` matches. `styles.inputTrigger` blanks both `--arene-menu-open-*` variables so the open popup doesn't fill the chevron.
- `ComboboxEmpty` is a live region Base UI needs mounted, so it can't be hidden. It renders nothing when there is a match, and `:empty` removes its padding.
- `states.fieldSurface` puts its halo on `:focus-visible`, which a chips frame never matches, so `chipsDrop` restates the border and shadow on `:focus-within`.
- `ComboboxSeparator` is `role="none"` with no `aria-orientation`, because a `listbox` may own only options and groups.
