# Sheet

- There is no `Viewport` part. The dialog's viewport is the scroll box its popup is centred in; a sheet is sized by its edge and centres nothing. A tall body scrolls inside the sheet, and a `top` or `bottom` sheet has no height cap unless one is passed through `xstyle`.
- `sides` uses physical properties (`right: 0`, `left: 0`), unlike the drawer's logical ones, because `translate3d` has no writing-direction form and the closed transform has to push toward the sheet's own edge. The sheet assumes LTR.
- The close button's `space.s2_5` inset is arithmetic, not a free choice: the ghost `icon-sm` button is 28px around a 16px glyph, so the glyph lands on the header's `s4` padding edge, level with the top of the title's line box.
