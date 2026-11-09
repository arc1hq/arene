# Sidebar

Decisions behind `src/base/sidebar.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

`src/base/sidebar.tsx` is shadcn's sidebar with Base UI's `useRender` where
shadcn had `Slot`. Most of the file is state that shadcn's Tailwind reads off
ancestors and siblings, moved to where React can hand it out.

- Two contexts under `SidebarContext`. `SidebarPanelContext` is set by
  `Sidebar` with `side`, `collapsible` and `iconMode` (collapsed, `icon`, not
  mobile); every part that hides or shrinks in the icon rail reads `iconMode`
  in place of `group-data-[collapsible=icon]`. `SidebarMenuItemContext` is set
  by each row: the button reports its `size`, an action reports that it
  exists, and the action and badge take their `top` from the size while the
  button pads its end for the action. Both reports are `useLayoutEffect`s, so
  they land before the first paint after hydration; prerendered HTML has the
  defaults, and the page says so
- `variant` is on `SidebarProvider`, not `Sidebar`. The `inset` variant colours
  the wrapper and margins the `SidebarInset`, both siblings of the panel, and
  shadcn reaches them with `has-data-[variant=inset]` and `peer-data-*`. The
  panel reads it back from context
- `showOnHover` on an action is `stylex.when.ancestor(":hover" | ":focus-within",
sidebarMenuItem)` nested under `breakpoints.md`, with the marker spread on
  the `li`. Nested, not beside: a `when` condition ranks below a media query
  when the two conflict, so as siblings the `md` zero would beat the hover one.
  The open-menu case, where the pointer has left the row, is
  `[data-slot="sidebar-menu-action"][aria-expanded="true"]` in `interop.css`
- A menu button that is a menu trigger keeps the accent fill through
  `[data-sidebar="menu-button"][aria-haspopup][aria-expanded="true"]` in
  `interop.css`, reading the `--carbon-menu-open-*` variables the button sets.
  Not the slot: a row rendered through `DropdownMenuTrigger`'s `render` comes
  out with `data-slot="dropdown-menu-trigger"`, because Base UI merges the
  trigger's props over the rendered element's. Not `data-variant` either, since
  the `default` variant is not in the button rule's list and a default `Button`
  would match. `data-sidebar` is the one attribute nothing else writes
- The desktop panel is `position: fixed` with `insetBlock: 0` and no explicit
  height, beside an in-flow `sidebar-gap` that animates its width. Both move on
  `duration.panel` and `ease.spring`, the geometry timing, and have to share it
  or the page jitters against the panel. `ComponentPreview`'s `block` prop puts
  `contain: layout` on the stage, which is what pins that fixed panel to the
  demo card instead of the viewport
- Widths are runtime variables on the wrapper, `--carbon-sidebar-width` and
  `--carbon-sidebar-width-icon`, set through `style` as the Tabs indicator
  properties are. Not `xstyle`: `StyleXStyles` is a weak type, and a style
  made only of custom properties fails to assign to it. Prefixed like every
  other carbon variable, and distinct from shadcn's `--sidebar-width`
- `useIsMobile` is `useSyncExternalStore` on `matchMedia("(width < 48rem)")`
  with a `false` server snapshot, so prerendered HTML always ships the desktop
  panel. The query is a literal because `breakpoints.md` carries the `@media`
  prefix `matchMedia` rejects
- The mobile sheet keeps `data-slot="sheet-content"`. shadcn overwrites it with
  `sidebar`; keeping the sheet's anatomy lets consumers target it consistently.
  The sidebar writes `data-sidebar` and `data-mobile` beside it instead
- Focus rings are `states.rowFocusRing`, the solid `shadow.rowRing`, not
  `states.focusRing`: no row has a border for that style to colour, and its
  30% halo alone falls under 3:1. It is merged straight after each part's base
  style. The `outline` variant writes `boxShadow` for its own edge and so
  replaces the ring, which is why it spells `shadow.rowRing` in its own
  `:focus-visible` entry. `sidebarStyles.menuButton` and `menuSubButton` are
  arrays that carry the ring, so a row built from the maps keeps it. The
  sidebar palette still themes the fills; it has no ring of its own
- The active row, `SidebarMenuButton` and `SidebarMenuSubButton` alike, is a
  solid `sidebarAccent` fill (`rowActive`), not a raised key. The rail is
  usually the page's own white (the docs set it so), and a white key there is
  only a faint ring. The fill writes no shadow, so the row's 2px focus ring
  still holds. Hover is the list-row highlight, `itemHighlightBg`,
  so a hovered row reads as a lighter step than the current one
- The `inset` variant is the tray-and-panel stack: the wrapper takes
  `color.tray`, the panel goes transparent so the sidebar is part of that
  tray, and `SidebarInset` is the raised panel, `color.card` with
  `shadow.raised`. Not the page fill: dark mode's `background` is below the
  tray, so the page would read as sunk into it. The floating panel is a raised
  panel too, its edge the ring inside `shadow.raised`
- `SidebarMenuSkeleton` takes its 50–90% text width from a hash of `useId()`
  rather than `Math.random()`, so the server and the client agree
- `sidebarStyles.truncate` replaces `[&>span:last-child]:truncate`; the page
  tells the reader to put it on the label `span`. The cookie is
  `carbon-sidebar`, per the storage-key rule. The RTL section is dropped as
  elsewhere

- `SidebarPanel` owns the host rendering for the static and desktop branches, so resizing or changing `collapsible` never conditionally calls a hook. The mobile branch delegates `render` to the sheet popup. Active row state keeps its existing `data-active="true"` spelling through a state-attribute mapping.
- Peek is provider state, `peeking`, not a third `state`. A peeking panel is
  still collapsed: the gap stays shut so the page does not move, and only the
  fixed container comes back in, over the page, casting a shadow toward the
  page only: the popup shadow's ring doubled the panel's border. `setPeeking(false)` waits `SIDEBAR_PEEK_CLOSE_DELAY`
  so the pointer can cross from a `peek` trigger to the panel, and the panel's
  own pointer events keep it out while the pointer is on it. Opening the panel
  clears the peek, so a click on the trigger mid-peek pins the same panel in
  place. Escape ends a peek. `SidebarTrigger` only peeks with `peek`, on
  desktop, while the panel is closed
- The provider reads its own cookie back in a layout effect when uncontrolled.
  Writing the cookie only helped a server that passes it in as `defaultOpen`;
  a statically hosted page has none, so a collapsed panel reopened on every
  load. The restore runs before paint and sets `instant` for two frames,
  which drops the gap's and container's transitions, so the panel lands
  instead of replaying the collapse. Prerendered HTML is still open; a page
  that must not flash before hydration needs a pre-paint stand-in of its own
  (the docs shell has one in `globals.css`)
