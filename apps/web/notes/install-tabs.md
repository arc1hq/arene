# Install tabs

- The `h2` right before the tabs is moved inside them by `remarkRegistrySource`
  (`adoptHeading`), so heading and switch share a wrapping flex row. An
  absolutely positioned switch cannot wrap and overlaps the heading on a narrow
  column. The heading stays a real `h2`, so the TOC and its anchor still work.
- Inside that row the `h2` drops its typeset margins and the tabs root takes the
  heading's top margin instead, in `globals.css`. Typeset and StyleX sit in
  layers that order differently in dev and in the production build, so only an
  unlayered rule gives the same spacing in both.
- Both panels are `keepMounted`, so the Manual source is in the prerendered
  HTML. The stored tab is read after mount; an unknown stored value falls back
  to the first method, because it would otherwise leave both panels hidden.
- The panel resets `fontSize` and `lineHeight` to `inherit`: `TabsContent` sets
  `text.sm` for UI panels, and here typeset owns the prose size.
- The labels live in `installMethods` in `site.ts` because the Markdown export
  writes them too and plugins cannot import `.tsx`.
