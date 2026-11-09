# Install tabs

`InstallTabs` is the Command | Manual switch on the installation page and on
every component page. A component page never writes it: `<ComponentInstall>`
is expanded into it by `remarkRegistrySource`, which writes the command and
its "Also adds" line from the registry and keeps the hand-written steps as the
Manual panel. `installation.mdx` writes `<InstallTabs>` by hand.

- The choice persists through `useTabGroup` under the `install-method` group,
  so picking Manual on one page holds on the next and survives a reload. The
  stored value is read after mount, so prerendered HTML always shows Command.
  A stored value that is no longer one of `installMethods` falls back to the
  first, since an unknown value would leave both panels hidden.
- Both panels are `keepMounted`. The unselected one is in the prerendered HTML
  with `hidden`, so its source is indexable and findable with the browser's
  search, and switching does not remount code blocks.
- The panel takes `fontSize` and `lineHeight` back to `inherit`. `TabsContent`
  sets `text.sm` for UI panels; here the panel holds prose, and typeset owns
  its size.
- Only the list carries `not-typeset`. The panels stay inside typeset so steps,
  paragraphs and code blocks look like the rest of the page.
- The labels live in `installMethods` in `src/config/site.ts`, not here,
  because the Markdown export in `plugins/docs-markdown.ts` writes the same
  labels and plugins cannot import a `.tsx` module.
