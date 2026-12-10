# Kbd

- The cap is flat, a `muted` fill and a `border` hairline. It started as `states.key`, and beside the text it annotates the key's top light and drop were decoration.
- `KbdGroup` renders a `kbd`, as shadcn's does, because nested `kbd`s are how HTML marks up a key combination. It sets no type, so a `+` between keys takes the surrounding text's styling.
- Geist Mono has none of the modifier glyphs (⌘ ⇧ ⌥ ⌃), so the mono stack fell back to Menlo, whose symbols are smaller and sit at their own heights. A string child is split so each modifier glyph is set in the sans stack, where Geist and the system UI font draw them at letter size on one line. Checked on macOS Chrome only.
