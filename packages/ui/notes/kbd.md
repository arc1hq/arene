# Kbd

Decisions behind `src/base/kbd.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

- The cap is flat: `muted` fill and a `border` hairline. It started as `states.key`, the raised secondary surface; beside the text it annotates the top light and drop were decoration
- The label is `mutedForeground`, not the key's foreground. A shortcut is metadata beside the thing it triggers, and full-contrast caps outweigh the menu row or the search field they sit in
- `KbdGroup` renders a `kbd`, as shadcn's does: nested `kbd`s are how HTML spells a combination. It sets no type of its own, so it inherits the prose or control it sits in, and text between keys (a `+`) takes that styling
- `DropdownMenuShortcut`, `ContextMenuShortcut` and `CommandShortcut` still render plain text. Moving them onto `Kbd` is a follow-up for those files
