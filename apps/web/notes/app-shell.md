# App shell

The docs live under the pathless `routes/_shell/route.tsx`.
The landing page remains outside it. This follows Jamie DS’s layout ownership:
the shell renders one navbar, one sidebar, and one content container for every
section. Route pages never set their own maximum width or outer padding.

The shell uses carbon’s `SidebarProvider`, `SiteHeader`, `DocsSidebar`, and
`SidebarInset`. The header's brand block sits on the rail's column and carries
the rail's right border, so the rail's edge runs unbroken from the top of the
page and the header's bottom rule meets it in a T; the drawn 45° joint is gone.
The cell is the mark on a graphene lattice (`GrapheneLattice`), with the
sidebar trigger at its far end. The mark keeps the rail's 24px text inset in
both states, so collapsing never moves it. With the rail collapsed, the
whole cell is the hover zone that peeks it (`setPeeking` on the cell, not
`peek` on the trigger, whose own leave would close the peek as the pointer
crossed onto the mark), and a click on the trigger pins it back. Collapsed,
the cell drops its end padding and the bar most of its start, so the gap from
the trigger to the nav matches the one from the mark to the trigger.

The mobile sheet opens on the same picture as a banner: the mark on the
lattice at half strength, radially masked so it dissolves into the sheet's
fill. The list carries `scroll-fade-y`, so rows fade under the banner (and
under the header on desktop) as it scrolls, rather than cutting off.

A collapse survives a reload. The provider restores it from its cookie after
hydration, but the prerendered HTML is always open, so until then the page
would show the rail and snap it shut. The boot script in `__root.tsx` marks
`<html>` with `data-sidebar-restore="collapsed"` from the same cookie before
paint, and `globals.css` draws the collapsed rail and header cell from that
attribute with `!important` stand-ins for the StyleX state styles; the brand
cell and bar carry `data-slot`s for it. The shell's layout effect clears the
attribute once React holds the state, before the first painted frame. The sidebar is
15rem wide through `--carbon-sidebar-width`; `--header-height` offsets the main
content. The content container is always 48rem maximum, with 24px inline padding,
40px top padding, and 96px bottom padding.

`DocsSidebar` lists the docs sections. The same sidebar becomes a Sheet below
`md`, includes the main nav links, and closes on navigation. Navigation between
pages preserves the shell and sidebar open/collapsed state.

`ArticleLayout` wraps each docs page. The TOC sits outside the reading column,
so it never changes its width. The inset is an inline-size query container; at
78rem of available width the TOC takes the outer gutter, and below that it is
hidden. This query follows the actual space left after the sidebar, including
when collapsed.

Sidebar rows remain `SidebarMenuButton render={<Link />}` with explicit active
state rather than concatenating Router active classes. The current page is the
sidebar's solid `sidebarAccent` fill. A raised white key was tried and dropped:
on the rail's page fill it reads as a faint outline, not a selection. Idle rows are muted and take the list-row
highlight on hover, the same fill as the section labels. Collapsible groups keep
their links mounted for the prerender crawler and reveal the active entry when
navigated into. All navigation reads metadata only; compiled MDX remains in the
docs splat route.

The navbar has one link per place, and today that is only Docs. Components are
part of Docs, so they have no link of their own. The docs rail groups pages by their
`group` frontmatter under small muted labels, in `docsGroupOrder`; nothing folds,
because the rail is a table of contents rather than a tree, and the folded state
was one more thing to reveal on navigation. Guides come first, Installation at the
top of them by `order`, then every component in one A-to-Z list. A page with no
group would sit unlabelled above both; none does today. Grouping components by kind (Actions, Forms, Overlays…) was tried and
dropped: a reader looking for Tooltip scans for the name, not for which kind we
filed it under. A page's header is its title and description
with no breadcrumb above: the rail already shows where the page sits. The bottom
pager is two flat hairline cards that walk the same order.

## Search

`DocsSearch` sits in the header's trailing group: a field-shaped button from
`md`, where the rail comes out, and an icon button below. ⌘K / Ctrl+K toggles the palette, and `/` opens it
outside editable elements. The modifier key shows ⌘ until mount, then switches
to Ctrl off Apple platforms, so the prerendered HTML and hydration agree.

The trigger is all the header ships. `docs-search-palette.tsx` and
`/docs/search.json` are fetched when the browser is idle after load (about 40 KB
gzipped), or sooner on hover, focus or a click. Waiting for the first open made
a phone tap feel slow: touch has no hover to start the download early, so the
chunk and the index both loaded after the tap. The palette is not `lazy()`.
It is kept in state and mounted once it has loaded. `lazy()` suspends on its
first render even when the chunk is cached, and React 19 holds a Suspense
reveal for about 300 ms, so the first open always waited that long.

Below `md` the palette is full screen (see `packages/ui/notes/command.md`),
with a Cancel button at the end of the field. On a phone, each result shows its
description under the title instead of beside it. Page titles,
descriptions and groups come from the frontmatter glob through `docGroups()` in
`lib/docs.ts`, which groups them with `docSections()` from `lib/doc-order.ts`, the
one place that names a group. Headings come from
`/docs/search.json`, which `plugins/docs-search-index.ts` builds from the MDX
source with Fumadocs' own `remarkSteps` and `remarkHeading`, so the ids match the
rendered page. It is a dev middleware and an emitted asset, like the Markdown
export, and the palette fetches it the first time it opens. Importing
`doc-content.ts` would load the page index wherever the palette is, and
`collections/server` every compiled page; a server function would 404 on a
static host.

The palette ranks and caps results itself and passes Base UI `filter={null}`.
Titles rank above descriptions, and a heading must match on its own text. The
page title can only narrow a heading match, so "button installation" finds one
row and "installation" doesn't list every page. Recently visited docs pages are
kept in `localStorage` and read after mount.
