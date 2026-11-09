# Sheet

Decisions behind `src/base/sheet.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

`src/base/sheet.tsx` is the dialog's primitive pinned to an edge. It shares
the dialog's scrim and the `states.popupSurface` fill; the
differences are what the file is about.

- There is no `Viewport` part. The dialog's viewport is the scroll box the
  popup is centred in; a sheet is sized by the edge it sits on and centres
  nothing, so `SheetContent` renders portal, overlay and popup only. A body
  taller than the sheet scrolls on its own (`VStack` `grow` + `scrollable`),
  and a `top` or `bottom` sheet is capped through `xstyle`, not by default
- The panel takes `shadow.popupLifted`, the dialog's level, and draws no
  border. The lifted shadow's hairline ring runs round all four edges, but
  three of them sit on the viewport's edges with the ring just past them, so
  the only one anyone sees is the edge facing the page. A border there would
  be a second edge beside the ring
- The popup slides in from past its edge (`100% + 2px`) instead of scaling,
  on `ease.decelerate` like the drawer, 400ms in and 300ms out; the shorter
  exit and the scrim's matching clock use the `transitionStatus === "ending"`
  callback branch. Each `side` style sets `--carbon-sheet-closed-transform`
  and the hidden style reads it, so adding a side is a new entry in `sides`. shadcn's base variant nudges `2.5rem` with a fade; the full slide
  is the Radix variant's, and it is what reads as directional
- The close glyph sits on the header's padding edges. The ghost `icon-sm`
  button is 28px around a 16px glyph, so a `space.s2_5` inset puts the glyph
  flush with the content's right edge and level with the top of the title's
  line box
- The `sides` map uses physical properties (`right: 0`, `left: 0`),
  unlike the drawer's logical ones. The closed transform has to push toward
  the edge the sheet sits on, and `translate3d` has no writing-direction
  form, so the positioning is kept physical to match it
- The popup spaces its children with `gap: space.s4`; `SheetHeader` and
  `SheetFooter` pad all four sides, so a body between them takes inline
  padding only. That is shadcn's layout, not the drawer's (where the header
  pads top and sides and the body pads itself)
- The footer is a column at every width, as in shadcn: a side sheet is
  `24rem` wide and two full-width buttons stack better than they wrap. The
  tray is `states.trayFooter`, shared with the dialog, drawer and card
