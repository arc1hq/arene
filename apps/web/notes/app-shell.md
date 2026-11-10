# App shell

- The header's brand cell sits on the rail's column and draws the rail's end border, so the rail's edge runs unbroken from the top of the page and meets the header's bottom rule in a T.
- With the rail collapsed, the whole brand cell is the hover zone that peeks it (`setPeeking` on the cell). Peeking from the trigger alone closed as the pointer crossed from the trigger onto the mark.
- A collapse survives a reload, but the prerendered HTML is always expanded and the provider reads its cookie only after hydration, so the rail would show and then snap shut. The boot script in `__root.tsx` sets `data-sidebar-restore="collapsed"` on `<html>` from the same cookie before paint, and `globals.css` draws the collapsed rail and header from it with `!important` stand-ins for the StyleX state styles. The `brand-cell` and `header-bar` slots exist for those rules. `_shell/route.tsx` removes the attribute in a layout effect, before the first frame React paints. Change those rules when the collapsed styles in `site-header.tsx` or the sidebar change.
- The column and the TOC are centred as one block, so the TOC fits from a 64rem inset (a 1280px window with the rail open). When it sat in the gutter beside a centred column it needed 78rem, which hid it on a 1440px laptop. The inset is an inline-size container, so `shellQuery.toc` measures the space left beside the rail, collapsed or not.
- Below `shellQuery.toc` the TOC becomes the page bar. It sits after the page header as a zero-height sticky anchor, so it takes no space and appears only once the title has scrolled away. The anchor is stuck exactly when that has happened, which is the whole test for showing the bar.
- While the bar shows, scrolling down slides the header away and the bar rises into its place; scrolling up brings both back. The header stays when the rail is open, because its brand cell is the top of the rail. The page bar owns the scroll logic and publishes the decision through `lib/header-hidden.ts`; the header only reads it.
- Headings take `scroll-margin-top` in `globals.css` under the same 64rem query, because `scroll-padding-top` on `:root` only clears the header; change both with the bar's height.
- Prose is capped at 66ch while previews, code and tables keep the column's width. The cap is a `globals.css` rule on typeset's children, since the MDX children aren't ours to style.
- The current page is the solid `sidebarAccent` fill. A raised white key read as a faint outline on the rail's page fill.
- No rail group folds. A folded group was one more thing to reveal when navigating into it.
- Grouping components by kind (Actions, Forms, Overlays) was dropped. A reader looking for Tooltip scans for the name.

## Search

- The header ships only the trigger. The palette chunk and `/docs/search.json` load when the browser is idle after load, or sooner on hover, focus or a click. Waiting for the first open made a phone tap slow, because touch has no hover to start the download early.
- The palette is not `lazy()`. `lazy()` suspends on its first render even when the chunk is cached, and React 19 holds a Suspense reveal for about 300 ms, so every first open waited that long. `DocsSearch` keeps the loaded component in state and mounts it once it arrives.
- The modifier shows ⌘ until mount, then Ctrl off Apple platforms, so the prerendered HTML and hydration agree. Recent pages come from `localStorage`, also read after mount.
- Headings come from `/docs/search.json`, which `plugins/docs-search-index.ts` builds from the MDX source with Fumadocs' `remarkSteps` and `remarkHeading`, so the ids match the rendered page. The palette can't import `doc-content.ts` (it would pull in the page index) or `collections/server` (every compiled page), and a server function would 404 on a static host.
- The palette ranks and caps results itself and passes Base UI `filter={null}`. A heading matches on its own text and the page title only narrows it, so "button installation" finds one row and "installation" doesn't list every page.
