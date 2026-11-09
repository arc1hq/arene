# Install tabs

`InstallTabs` is the Command | Manual switch on the installation page and on
every component page. A component page never writes it: `<ComponentInstall>`
is expanded into it by `remarkRegistrySource`, which writes the command and
its "Also adds" line from the registry and keeps the hand-written steps as the
Manual panel. `installation.mdx` writes `<InstallTabs>` by hand.

- The switch is the segmented `TabsList` (a well with a raised key), not the
  line variant. When the tabs sit directly under an `h2` (every component
  page's `## Installation`, and `## Setup` on the installation page),
  `remarkRegistrySource` passes `inline`, generated or hand-written alike, and
  from `sm` up the list is lifted into the heading's row, aligned right. Keep
  prose out from between that heading and the tabs: a switch floating between
  paragraphs reads as a stray button.
  The heading stays in the MDX so the TOC and its anchor are untouched. The
  offset is derived from typeset rather than tuned: the element after an `h2`
  gets a `1em` top margin and the `h2` line box is `1.25 × 1.4 = 1.75em`, so
  `bottom: calc(100% + 1em + (1.75em - s8) / 2)` centres the `s8` list on the
  heading. The root sets its own top margin to the same `1em`: in the
  production stylesheet StyleX's margin wins over typeset's `h2 + *` rule and
  in dev it loses, so both have to say `1em` for the offset to hold. Change
  typeset's heading size or flow and this moves. Below `sm`,
  or without an `h2` right before it, the list stays in flow above the panels.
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
