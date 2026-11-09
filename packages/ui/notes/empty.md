# Empty

Decisions behind `src/base/empty.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

- The root is a tray (`color.tray`, `radius.xl`), not shadcn's dashed outline. A dashed hairline is the flat look carbon is leaving; the tray is the surface the system already uses to set a group apart, and the flat icon tile sits on it. Inside a surface that already has a fill (a table body, a card), drop the tray with `xstyle` and keep the layout
- `EmptyHeader` is kept from shadcn's anatomy because the spacing has two rhythms: media, title and description sit close (`s1`), the content follows at `s6`. One gap on the root can't express both
- `EmptyMedia` carries a `marginBlockEnd` against the rule that children have no margins: the tile sits further from the title than the title from its description, and a flex gap can't vary between siblings
- The `icon` variant is `states.iconTile` at `s10` with a `s5` glyph; `default` adds nothing, so an avatar or illustration brings its own size
