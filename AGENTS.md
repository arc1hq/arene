# AGENTS.md

Agent instructions for **arene** — an opinionated React design system built on Base UI and StyleX.

The product is named `arene`; `arc1` is only the org it belongs to. The domain is `arene.style`, and package scope, storage keys and display names are all `arene`. The GitHub repo is `arc1hq/arene`.

## Commands

```bash
pnpm install          # install deps
pnpm dev              # all apps in parallel
pnpm dev:web          # only apps/web (port 3001)
pnpm build            # production build
pnpm lint             # oxlint all workspaces
pnpm fmt              # oxfmt all workspaces
pnpm check-types      # typecheck all workspaces
pnpm knip             # find unused files, exports, and dependencies
pnpm --filter @arene/web test   # tooling tests, including token contrast
pnpm --filter @arene/web e2e    # Playwright + axe over a built dist/client
pnpm clean            # clear build caches
```

## Structure

Turborepo + pnpm workspaces. Read each workspace's `package.json` for details.

```
apps/
  web/       TanStack Start docs site (@arene/web)

packages/
  ui/        Design system (@arene/ui)
  icons/     SVG icons (@arene/icons)
  typescript-config/
```

`packages/ui` is the product; `apps/web` documents and exercises it.

## Stack

TanStack Start, TypeScript strict, StyleX (compiled atomic CSS, no runtime), oklch theme tokens as `light-dark()` pairs in `packages/ui/src/theme/tokens.stylex.ts`, Base UI as the primitive layer, Geist fonts, oxlint (with `@stylexjs/eslint-plugin` loaded through `jsPlugins`), oxfmt.

What arene looks like and how a component is shaped — the invariants, the visual defaults, component anatomy and the StyleX review checklist — is the `design` skill at `.claude/skills/design/SKILL.md`. Read it before building or reviewing UI or StyleX code. The reasoning behind the visual defaults (insets, nested corners, alignment, page layout, light, hierarchy and motion) is the `arene-design-language` skill at `.claude/skills/arene-design-language/SKILL.md`. It is also published to consumers' agents (see **SEO and agent discovery**), so it names only what a consumer's project has.

## Code style

Configured in `.oxfmtrc.json` — no semicolons, 2-space indent, 100 char width, trailing commas. Run `pnpm fmt` after changes.

## Import conventions

Apps use tsconfig path aliases (`@ui/*`, `@icons/*`) instead of full package names:

```ts
// UI — subpath exports via @ui/ alias
import { Button } from "@ui/base/button"
import { color, space } from "@ui/theme/tokens.stylex"
import { useTabGroup } from "@ui/lib/tab-group"

// Icons — explicit default imports via @icons/ alias, no barrel
import GitHubIcon from "@icons/GitHubIcon"

// CSS
@import "@arene/ui/theme.css";
```

## packages/ui exports

Subpath exports follow `./category/*` → `./src/category/*`:

- `@ui/base/*` — components (`src/base/*.tsx`)
- `@ui/lib/*` — utilities (`src/lib/*.ts`)
- `@ui/theme/*` — StyleX token modules and `states.ts`, the shared state styles (`src/theme/*.ts`)

There is no `hooks` category — it was removed when the last hook was deleted. Re-adding one means restoring both the `./hooks/*` export key and the `src/hooks/` directory, plus the entry pattern in `knip.json`.

`@arene/ui/theme.css` is the element reset, the `color-scheme` switch and the font stacks; every design token lives in `./theme/*` (`src/theme/*.stylex.ts`), beside `states.ts`, which is a `create()` module rather than a token one and so cannot take the `.stylex.ts` extension. They are separate export keys — don't conflate them, and the same goes for `./base/*` (components). The reset reads flat properties (`--border`, `--ring-50`, …) that the `interop` `defineVars` group in `tokens.stylex.ts` publishes on `:root` — keys starting with `--` keep their literal names, which is what lets hand-written CSS share the compiled tokens.

Adding a new category means adding both the `exports` entry in `packages/ui/package.json` and the `src/<category>/` directory.

## Content (apps/web)

MDX runs through Fumadocs MDX, compiled by the `fumadocs-mdx/vite` plugin.

```
apps/web/
  source.config.ts             collection definitions + global MDX options
  content/docs/**/*.mdx        the docs collection
  .source/                     generated entries (gitignored)
```

- Guides read Installation, Styling, Layout, Theming, then React Hook Form, with `order` 0 through 4.
- Foundations read Color, Corner radius, Shadows, then Cursor, with `order` 0 through 3. A token table on one of them restates `tokens.stylex.ts` by hand, so change both together.
- `source.config.ts` defines the `docs` doc collection and its Zod frontmatter schema (`title`, `description`, `order`, `group`). Validation runs at build time, so a bad field fails the build rather than rendering `undefined`
- The plugin generates `.source/{server,browser,dynamic}.ts`, aliased as `collections/*`. Only `collections/browser` is used — it returns lazy importers, so a page's compiled MDX enters the bundle only when that page is opened
- **Never import `collections/server` from a route.** It eagerly globs every compiled page and pulls Pierre Highlights plus `node:fs` in with it. It is server-only, which is why using it forces a `createServerFn` boundary
- Content is read through two globs, split on purpose. `src/lib/docs.ts` globs `{ collection: "docs", only: "frontmatter" }` — that query compiles to a bare `export const frontmatter = {…}`, no MDX and no Pierre Highlights — and everything that needs titles on every route (the sidebar, the pager) imports only that. `src/lib/doc-content.ts` globs the full page **lazily**, so every page is its own chunk, loaded when it is opened. It is imported by `routes/_shell/docs/$.tsx` and nothing else, and the route's loader takes it through a dynamic `import()`, because the loader stays in the route tree, which is in the entry. An eager glob here put every highlighted page in one 17 MB chunk that every docs visit downloaded, and made the dev server compile all sixty pages on the first request (about twelve seconds)
- The frontmatter glob is eager and sync. The content glob is awaited in the docs route's loader (`loadDocContent`), so on the server and on client navigation (including `intent` preloads) the page is in hand before it renders. Hydration does not re-run loaders, so the router's `hydrate` option in `src/router.tsx` loads the page's chunk (`preloadDocContent`) before React hydrates anything. Letting `useDocContent` suspend during hydration instead lost the whole article: a sync update above the still-dehydrated `<Suspense>` in `$.tsx`, such as the sidebar's `useIsMobile` flipping on a phone, made React discard the prerendered HTML and client-render the page, which rebuilt about 7,000 nodes and moved LCP behind the chunk. The `<Suspense>` remains for a chunk that fails to load. It is a plain dynamic import, not a server function, so static hosting still works. In dev, the module's state lives in `import.meta.hot.data`, and a hot update keeps the last copy of a page on screen until the new one has loaded
- `only: "frontmatter"` skips Zod validation, but every page is also in the `doc-content.ts` glob and prerendering renders all of them, so bad frontmatter still fails the build
- Adding a server function anywhere in a route loader breaks static hosting: the client requests `/_serverFn/<hash>` on navigation and 404s. Prerendered first loads still work, which makes this easy to miss — test by serving `dist/client` statically and clicking between pages, not by loading a page directly
- Routing is one splat route, `src/routes/_shell/docs/$.tsx`, so `content/docs/components/button.mdx` is `/docs/components/button` with no route file per page. The rail groups pages by their `group` frontmatter (Guides, Foundations, Components, Utilities), not by folder, so a page's URL never moves when it is regrouped; a page with no `group` sits in the unlabelled block at the top. `order` sorts within a group, and pages that leave it out sort by title. Group order is `docsGroupOrder` in `src/config/site.ts`, not a side effect of page numbers, and `docSections()` in `src/lib/doc-order.ts` is the one place grouping is decided: the rail, the reading order (`DocsPager`), the search and `llms.txt` all read it. It is plain data with no Vite globs and imports `site.ts` relatively, because the build plugins load it through `vite.config.ts`, where no alias resolves.
- `src/lib/token-source.ts` parses the token file's source text for `plugins/design-tokens.ts` and the contrast test. `tests/contrast.test.ts` lists text and edge pairs and asserts each in both schemes: text reaches 4.5:1, edges 3:1. A new text color, or a surface that text sits on, goes in a list
- There is no docs landing page. `/docs` is a redirect to `docsEntryPath` in `src/config/site.ts` — see **Static prerendering** for the half of that which a file host needs
- Every docs page also ships as Markdown at `docMarkdownPath(slug)` (`/docs/components/button.md`), written by `plugins/docs-markdown.ts`: a middleware in dev, emitted assets in the build. It runs `remarkRegistrySource` on its own unified pipeline, so the export carries the same sources and consumer import paths as the page, then flattens components to Markdown (`<Steps>` → ordered list, callouts → quotes, site links absolute). `PageActions` in the page header copies it and hands its public URL to the assistants — a URL, because a page with its source inlined is far too long for a query string. A new MDX component whose props carry content needs a case there; otherwise the export keeps only its children
- The same plugin writes `/llms.txt` (llmstxt.org: a summary, the agent skills, a quick setup, then every page's `.md` URL in rail order) and `/llms-full.txt` (every page's Markdown in one file, each under a `Source:` line). The paths are `llmsTxtPath` and `llmsFullTxtPath` in `src/config/site.ts`. The quick setup (`quickSetup` in `docs-markdown.ts`) and the setup list in the `arene` agent skill restate `installation.mdx` by hand, and `scripts/registry-e2e.sh` applies the same edits: change all four together
- `remark-directive` reads `:name` anywhere in prose as a text directive, so "4.5:1" became an empty directive that rendered a `<div>` inside a `<p>` and broke hydration. `remarkLiteralDirectives` turns every text directive back into literal text; only container directives (`:::note`) carry meaning here. It runs right after `remarkDirective` in all three pipelines: `source.config.ts`, `plugins/docs-markdown.ts` and `plugins/docs-search-index.ts`
- Remark/rehype plugins are configured globally in `source.config.ts`. `remarkPlugins` takes a function so ordering is explicit: `(v) => [mine, ...v]` runs yours before the Fumadocs defaults (gfm, heading, image, structure)
- `remarkSteps` only matches **headings** shaped like `### 1. Title`, and a step group runs until the next heading of lower depth — put a `##` after the last step or trailing content gets absorbed into it. Hand-written `<Steps>`/`<Step>` renders identically, but each `<Step>` must _wrap_ its content — the counter is on the step box, not a sibling
- MDX components live in `src/components/mdx.tsx`. `:::note`/`:::warn`/`:::danger` directives become an `Alert` via `remarkDirectiveAdmonition`: `DocsAlert` in `mdx.tsx` maps the directive to a variant, adds its icon and passes `role="note"`, because a note on a page is not a live announcement. There is no separate callout component
- Rendered markdown is styled by [shadcn/typeset](https://ui.shadcn.com/docs/typeset), not Tailwind Typography. `src/styles/typeset.css` is a vendored copy of `https://ui.shadcn.com/typeset.css` — do not hand-edit it; re-download to update. It's listed in `apps/web/.prettierignore` so `pnpm fmt` leaves it byte-identical to upstream
- Tuning lives in the `.typeset-docs` preset in `globals.css`, which points typeset's font variables at `--font-sans` / `--font-mono` from `theme.css`. Typeset also reads `--color-foreground`, `--color-border` and friends plus `--radius`; the preset defines those as shims over the flat `interop` properties, so typeset doesn't run on its `currentColor` fallbacks and the aliases stay an app-local concern instead of shipping in the theme
- Only `<div className="typeset typeset-docs">` in `_shell/docs/$.tsx` is wrapped. The page header and TOC sit outside it and stay hand-styled. To opt a component out of typeset from inside, give it `not-typeset` (that's what `CodeBlock` and `ComponentPreview` do) or `data-not-typeset`
- Typeset styles the `pre` box itself. Pierre Highlights emits both themes as CSS variables (`defaultColor: false`), so the only thing left in `mdx.css` is the `.highlights` token-color switch — that part typeset cannot do

## Component previews (apps/web)

`<ComponentPreview name="button-demo" />` and `<ComponentSource name="button" />` are the two MDX components a component page is built from. Neither ships pre-highlighted HTML — a remark plugin turns them into ordinary fenced code blocks at compile time, so the one Pierre Highlights pass in `rehype-highlights.ts` highlights them alongside every hand-written fence.

```
apps/web/
  plugins/remark-registry-source.ts   expands the two tags into fences, rewrites aliases
  plugins/remark-package-manager.ts   one npm command -> a pnpm/npm/yarn/bun switcher
  plugins/playground-source.ts        evaluates a playground's controls for its default code
  plugins/docs-source-hmr.ts          dev-only, invalidates pages on source edits
  src/registry/demos/*.tsx            one file per preview
  src/registry/playgrounds/           two files per playground
```

- `remarkRegistrySource` replaces `<ComponentSource>` with a `code` node and appends one as a child of `<ComponentPreview>`, which stacks it under the demo. It runs in `remarkPlugins`, so there is no second highlighter and no themes to keep in sync
- It cannot be built on Fumadocs' own `<include>`: `remarkInclude` is injected **before** every user plugin, so a plugin that rewrote these tags into `<include>` would run too late. Reading the file directly is the only order that works
- `<ComponentSource name="…">` reads `packages/ui/src/base/<name>.tsx`; `demo="…"` reads `src/registry/demos/<name>.tsx`; `file="…"` reads a path under `packages/ui` (the setup page embeds `theme.css` and the token modules that way, so what it tells you to paste cannot drift from what ships). An unknown name **fails the build** with the path it tried, and a `file=` path that escapes `packages/ui` is rejected unless it is one of the exact `TOOLING_SOURCES` keys: `scripts/stylex-lint.mjs`, `apps/web/plugins/stylex-token-check.ts`, or `.oxlintrc.json`. These embed the live consumer checks in Styling without moving or copying them. HMR watches the same allowlist
- Aliases are rewritten to consumer paths (`@ui/base/*` → `@/components/ui/*`, `@ui/theme/*` → `@/theme/*`, `@ui/lib/*` → `@/lib/*`, `@icons/*` → `@/components/icons/*`) and `oxlint-disable` pragmas stripped by `toConsumerSource` in `plugins/consumer-source.ts`. The remark plugin applies it to **every** ts/tsx fence, not just generated ones, so a hand-written `import` example can't contradict the source block above it. The registry runs the same function over every file it publishes, so a pasted block and a CLI-written file are the same text. It is what makes either compile in a consumer's project, so the rewrite is load-bearing rather than cosmetic
- There is no registry module. `remarkRegistrySource` adds an `import` of each `<ComponentPreview name="…">`'s demo to the page and passes it as `component`, so a page's chunk carries its own demos and nothing holds all of them. Adding a demo means dropping a file in `demos/` with a default export; a page names it by basename. The Markdown export runs the same plugin with `importDemos: false`
- `docs-source-hmr.ts` exists because `_compiler.addDependency` (what the remark plugin calls) reaches Vite's SSR graph but not the client one, so editing a component or demo would leave the rendered code block stale until a manual reload. The plugin invalidates only the compiled doc modules that embed the changed file — `remarkRegistrySource` records each page-to-source pair in `plugins/embedded-sources.ts` as it reads it — for files under the watched roots (`src/base`, `src/lib`, `src/theme`, the demos) or the two embedded stylesheets; the update reaches `doc-content.ts`, which re-imports the open page and swaps it in place. Invalidating every page instead re-ran all of them through the remark plugins and Pierre Highlights, about eleven seconds per edit It is `apply: "serve"`, so it does not exist in the build
- `<ComponentPreview>` is a single card — demo on top, its fence stacked underneath — not a tab pair. Nothing is conditionally rendered, so the source is in the prerendered HTML and is only clipped by `max-h`; `collapsed` (on by default) folds it behind a **View code** button, `collapsed={false}` shows it outright
- Folding is skipped when the fence barely exceeds the clip: a `ResizeObserver` compares its scroll height against `COLLAPSED_HEIGHT + WORTH_FOLDING`, because a button that reveals one more line is worse than no button. The prerendered markup assumes it folds, and a short fence corrects itself on the first measure
- The fence arrives as a `CodeBlock` `<figure>` carrying its own card frame. `<ComponentPreview>` strips it by putting `CodeBlockFrameContext` at `"flush"`. The fence is compiled-MDX children, so a prop can't reach it — and StyleX has no `[&>figure]` to reach it with either, which is what turned a workaround into the right mechanism

### Playgrounds

`<ComponentPlayground name="button" />` is a preview with a control for each prop and code that follows them. A component gets one when it has at least two props whose effect a reader can see. It takes the place of `<name>-demo` at the top of the page, unless that demo shows a composition the playground cannot; then the demo stays and the playground goes under `## Playground` after Usage.

- `playgrounds/<name>.controls.ts` is `definePlayground({ controls, code })`, plain TypeScript with a relative import of `lib/playground` and no component imports, because `remarkRegistrySource` evaluates it at build time (`runnerImport`) to write the default code as a normal fence. That fence is what is prerendered, highlighted and exported to Markdown. `playgrounds/<name>.tsx` renders the component from `PlaygroundValues<typeof controls>`
- A control is named after the prop it sets, and lists every value the prop takes. `fallback` is the component's own default, which `code` leaves out; `initial` is where the control starts when that differs. A prop that takes an icon or other node is a `toggle`. `when` hides a control that has no effect with the current values
- `remarkRegistrySource` imports `ComponentPlayground` into the pages that use it, so pages without one don't load its controls. The component receives `activeValues`: a control hidden by `when` passes its fallback, matching the code
- `code` gets `props`, the values that differ from their fallback, and `values`, all of them. Build it with `snippet`, `ui`, `icon`, `from`, `jsx` and `expr`, never a hand-written template, and keep it the same tree the `.tsx` renders
- `tests/playground.test.ts` type-checks the code each control's values produce against the real components
- `FoldableCode` folds the code of previews and playgrounds alike. A playground passes `startsFolded` from its line count, so a short snippet does not fold and then open on load
- After a change the code is highlighted in the browser by the lazily loaded `highlight-code.ts`; until it arrives the previous fence stays, so nothing flashes unstyled

## Installation blocks (apps/web)

A component installs two ways, the shadcn CLI or copy-and-paste, and the page shows both as **Command | Manual** tabs. The section is `<ComponentInstall name="…">` wrapped around **hand-written MDX** — the manual `<Steps>` list: dependencies, a pointer at the token layer, the source, then a note to fix import paths. `remarkRegistrySource` turns the tag into `<InstallTabs>` with an `<InstallTab value="command">` it generates (the `npx shadcn@latest add @arene/<name>` fence, a link to the setup, and every arene component the CLI adds along with it, from `componentsAddedBy`) and an `<InstallTab value="manual">` holding the children unchanged. `installation.mdx` writes the tags by hand around only the part that differs, getting the packages and theme files; the edits both paths need follow as one shared `<Steps>` list.

- A component page is `content/docs/components/<name>.mdx` with `title`, `description` and `group: Components` and no `order`, so components sort A to Z. Start from an existing page: preview, installation, usage, feature examples, API reference
- The main demo is `<name>-demo.tsx`, or a playground (see **Playgrounds**); other examples take a descriptive suffix. Demos import through `@ui/*` and `@icons/*` only, with no app-only helpers, because their source is installation material. A demo of a prop shows every value it takes
- Install steps link any other arene component the source imports, name the helpers it needs (`state-styles.ts`, `field-state.ts`), and name `interop.css` or `mdx.css` when it leans on them
- The API reference links Base UI's reference for inherited props, then documents only arene's additions and changed defaults in Prop / Type / Default tables, plus `render`, `xstyle`, `className`, `style` where taken, the exported style map and each public `data-slot`
- Design reasoning goes in the component note, not on the page. Use `:::note` for a usage constraint and `:::warn` when an action would break something

- **Write every shell command in npm form.** `remarkPackageManager` expands a lone `npm install` / `npm create` / `npm run` / `npx` fence into a `CodeBlockTabs` switcher with pnpm, npm, yarn and bun variants, all four highlighted by the same Pierre Highlights pass. Each variant is a `CodeBlockTab` carrying its first word as `prefix`, which the select stands in for. A multi-line fence is treated as a script and left alone — so a command written as `pnpm add …` silently loses the switcher
- It collects matches before rewriting, because one of the four variants _is_ the npm command it matched on — transforming mid-walk re-matches its own output and recurses forever
- `CodeBlockTabs` is ours — the package manager is a `Select` standing in for the command's first word, not a tab row — and it is the one with `groupId` + `persist`: the package-manager choice syncs across every command on the page and survives a reload. The machinery is `useTabGroup` in `@ui/lib/tab-group` — an in-page listener set plus `localStorage`, read after mount so it can't disagree with the prerendered HTML. `Tabs` has none of that
- The manual dependency list is authored by hand, and the build checks it. `<ComponentInstall>` compares the packages in the first `npm install` fence inside it against the registry item's `dependencies`, which come from the component's imports, and **fails the build** naming both lists when they differ. When a component gains an import, update the fence in the same change. A utility page such as Shimmer uses the same tag: it also takes a `registry:lib` item, read from `packages/ui/src/lib/<name>.ts`, with the same check and command tab
- Every component reads tokens, so every component page's manual steps must link `/docs/installation`, which is where `theme.css` and `tokens.stylex.ts` are pasted from; the generated command tab links it on its own. A missing compiler alias throws. An alias pointing at the wrong existing file leaves an undefined hashed `var()` in the CSS, which `stylexTokenCheck` rejects

## Registry (apps/web)

arene publishes a shadcn-compatible registry, so `npx shadcn@latest add @arene/<name>` writes the same source a component page shows. `plugins/registry.ts` builds it: a middleware in dev, emitted assets in the build, with paths from `registryDir`, `registryItemPath`, `registryNamespace` and `registryInitItem` in `src/config/site.ts`.

- Outputs are `/r/<name>.json` per item and `/r/registry.json`, the catalog (every item without file contents). The catalog is also what `npx shadcn@latest mcp` reads once `@arene` is in a project's `components.json`
- Items: `init` (setup), `theme` (`theme.css`, `interop.css` and every module in `src/theme`), one `registry:lib` per file in `src/lib`, and one `registry:ui` per component with a page under `content/docs/components`. Title and description come from that page's frontmatter. A component importing an unpublished one, or any `@icons/*` or other `@ui/*` path the registry does not publish, fails the build
- Nothing is listed by hand. `dependencies` and `registryDependencies` come from each file's imports: `@ui/base/*` and `@ui/lib/*` become `@arene/<name>`, `@ui/theme/*` is skipped, `react` and `react-dom` are peers, and any other package becomes `name@range` from `packages/ui/package.json` (`@stylexjs/unplugin` from the root). The StyleX packages are pinned exactly, matching the repo, because the CLI otherwise installs the newest release and the compiler (`@stylexjs/unplugin`) and the runtime (`@stylexjs/stylex`) are released and tested in lockstep. An import with no version there, or a relative import, fails the build
- No component depends on `@arene/theme`. When one did, every `add` re-wrote the theme files: `add <name> --overwrite` reverted the consumer's edits to `tokens.stylex.ts`, which is where installation.mdx tells them to retheme, and a plain interactive `add` asked about `tokens.stylex.ts` every time. The theme arrives only through `init`, or `add @arene/theme` in a project that already has a `components.json`
- `init` is a `registry:item` that writes `~/components.json` (style `arene`, `rsc: true`, empty `tailwind` fields, the `@/components`, `@/components/ui`, `@/lib`, `@/hooks` aliases, and `registries: { "@arene": "<site>/r/{name}.json" }`) plus the theme files, and installs the theme's packages and `@stylexjs/unplugin`. It exists because `shadcn init` refuses to run without Tailwind, while `add <url>` of a universal item runs with no `components.json` at all. Its `docs` field only points at `installationPath`, so the edits are written in one place. Re-running it skips identical files. It carries no lib files; components pull `state-styles` and `field-state` in themselves
- `rsc` is `true` because with `false` the CLI's transform-rsc tests every file with one global (`/g`) regex, whose `lastIndex` carries over between files, so it strips `"use client"` from about half of them and `--diff` reports phantom changes. With `true` the directive stays, and Vite ignores it
- Targets are relative (`theme/tokens.stylex.ts`, `styles/theme.css`), not `~/src/…`, so the CLI puts them under `src/` when the project has one. Components and libs target `@ui/` and `@lib/`, which the CLI resolves through the aliases in the consumer's root `tsconfig.json` (Vite's template keeps them only in `tsconfig.app.json`, hence the setup step for both) and rewrites imports to match
- There are no `cssVars`, `css` or `tailwind` fields. The CLI merges them into the file at `tailwind.css`, in Tailwind v4 syntax (`@theme inline`, `@custom-variant dark`), and with arene's empty `tailwind.css` the path resolves to the project directory and the write crashes with `EISDIR`. The tokens ship as files instead. The registry URL has no `{style}`: the CLI substitutes the project's style there, and rewrites it to `new-york-v4` for projects it detects as Tailwind v4 (shadcn-ui/ui#10496). Keep `tailwind.cssVariables` at its default `true` in the shipped `components.json`: with it `false` and a `baseColor` set, the CLI's css-vars transform splits every string literal on spaces into a set, turning `"0 0 0 1px red"` into `"0 1px red"`
- `<ComponentInstall>` records the component's source and its transitive arene dependencies' as embeds (`addDependency` + `recordEmbed`), so dev HMR refreshes the "Also adds" line and the sitemap dates the page by those files too
- In dev the middleware builds every item against the request's host, so `init` from a dev server points `@arene` back at that server. The built `init.json` points at `siteConfig.url`, so against a Preview or a static `dist/client`, `scripts/registry-e2e.sh <base-url>` rewrites the `@arene` URL in `components.json` to the base URL after init. It runs the whole flow (init, the shared edits, add, re-run) in a scratch Vite app
- `tests/registry.test.ts` parses every item, the catalog and init's `components.json` with the schemas from the `shadcn` devDependency, and asserts the rules above
- The Command | Manual tabs: `apps/web/notes/install-tabs.md`
- Every item carries `meta.updated`, the date of the last commit to its sources, and `docs`, a pointer at its page's Markdown, which the CLI prints after `add`. `lint` is a `registry:item` that ships `scripts/stylex-lint.mjs` and an `.oxlintrc.json` that loads it with `@stylexjs/eslint-plugin`
- `plugins/design-tokens.ts` writes `/r/tokens.json` (`registryTokensPath`): every token in the Design Tokens Community Group format, generated from `tokens.stylex.ts`, with both schemes of a `light-dark()` pair under `$extensions["style.arene"].modes`. A token value it cannot express fails the build
- `plugins/changelog-feed.ts` writes `/changelog.xml` (`changelogFeedPath`), an Atom feed of `releases`, linked from the changelog route's head and from `/`
- `_headers` gives `/r/*` `Content-Type: application/json`, `Access-Control-Allow-Origin: *` and `Cache-Control: max-age=0, must-revalidate`, so `add --diff` compares against the deployed source rather than a cached copy

## Component notes

Notes hold only what the code cannot say: why a mechanism exists, an alternative that was tried and rejected, a browser or library bug being worked around, an order or coupling that looks arbitrary but is load-bearing. Source files carry no comments because code should explain itself, not because notes are where comments go, so a note never restates what the code, this file or the design skill already says. One component's note is `packages/ui/notes/<name>.md` for `src/base/<name>.tsx`, and the docs shell's is `apps/web/notes/app-shell.md`. Read it before editing the file, and delete it when nothing in it is left to say. A reason that spans components is stated once under **Styling**.

## Styling

**Composition.** Public host parts use Base UI’s `useRender` and accept `render` to replace their element or compose another component. Base UI wrappers inherit it. Stack uses `render` too; put replacement-element props on that element. Internal clipping layers and third-party resizable mechanics keep their own elements. State attributes come from `useRender`’s `state`; `data-slot`, `data-variant`, `data-size` and `data-orientation` remain explicit anatomy props.

Every component takes overrides the same way: `xstyle?: StyleXStyles`, merged last in `stylex.props()` so it wins, and `className?: string`, concatenated with `clsx` and no conflict resolution. Our own code passes only static plain-CSS hooks through `className` (`not-typeset`, `mdx-scrollbar`, `arene-icons`, `scroll-fade-x`). There is no `cn()` and no `tailwind-merge` — anything that must beat a component's own declaration goes through `xstyle`.

The prop is `xstyle`, not `style`, because `style` is still real inline CSS and several components need it: Pierre Highlights' `--hls-*` variables on a code block, the TOC's measured track geometry, a `Stack`'s one-off `width`. Astryx draws the same line, and taking `style` for StyleX forces an invented second prop for each of those.

A `className` attribute and a `stylex.props()` spread overwrite each other — whichever is second in the JSX wins — so the hook class always goes through `clsx(sx.className, …)` on a named result, never as a second attribute.

**Never concatenate two `stylex.props()` results.** Two atomic classes for the same property in one attribute leave the winner to stylesheet order. Merge inside one `stylex.props()` call instead. This is why `docs-sidebar.tsx` computes its active link from the pathname rather than using the router's `activeProps`, which concatenates.

A shared style replaces a whole entry or carries shared behaviour, because splitting display, typography, colour or width out of a mixed entry hides what that entry does.

Variants are exported style maps, such as `buttonStyles` and `tabsStyles`, so consumers can reuse them on other elements.

`text.sm` is only the size, so `fontSize` and `lineHeight: leading.sm` always travel together — a size on its own inherits the ancestor's leading and the scale loosens. The leadings are unitless ratios, so a nested `em` size scales its line box with them.

Shared parts that several components render live in `lib`, so the registry adds them with any component that imports them: `src/lib/modal-styles.ts` holds the overlay, viewport, popup, close button, header, footer, title and description that Dialog, AlertDialog, Sheet and Drawer share, plus `modalExits`, which runs an exit at three quarters of the enter duration on an accelerating curve. `src/lib/menu-styles.ts` holds the popup, item, label, separator, shortcut and indicator styles behind DropdownMenu, ContextMenu, Menubar, Select and Combobox, and `submenuAlignOffset()`, which lines a submenu's first item up with its trigger.

`src/lib/spacing.ts` shares the gap and padding maps between Stack and Grid. It lives in `lib` so the registry adds it with either component; `@ui/theme/*` imports are skipped as dependencies.

`width` in `tokens.stylex.ts` holds the named content width constants used by mixed entries and Grid auto-fit templates. `src/theme/widths.ts` pairs each constant with full width for Container and whole-entry reuse. `narrow` names the 12rem column without introducing another numeric scale. `src/theme/visibility.ts` names the visible display and range. Both display states are explicit because a later StyleX style replaces the entire display property, including its conditions.

Four things StyleX cannot express, and where each lives:

| Need                                                                                                              | Home                              |
| ----------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| Pierre Highlights spans, `.mdx-steps` counters, file-tree keyframes, alert description margins                  | `packages/ui/mdx.css`             |
| `@property`, scroll-driven masks, drawer gestures, icon sizing                                                    | `packages/ui/interop.css`         |
| `.no-transitions`, `::selection`, the theme toggle page's `::view-transition-*` rules (`data-theme-transition`, imported from `src/lib/theme-effects/transition.css`, which the page also shows as code to copy), `.typeset-docs`, the changelog's light/dark screenshot swap (`data-scheme-image`), the prose measure and heading scroll margin, `[data-active]` on TOC items, the pre-hydration collapsed rail, the assembly's pre-hydration still state, the install-tabs heading row margins, the margin around code blocks and file trees in prose | `apps/web/src/styles/globals.css` |
| Everything else                                                                                                   | `stylex.create()`                 |

Choose the styling mechanism based on who owns the state:

- **State the component knows** (open, active, disabled, `aria-invalid`) is a conditional style. Base UI hands it over through the `className`/`style` callbacks, which run during SSR too — that is what keeps prerendered HTML styled. `stateStyles` in `@ui/lib/state-styles` returns both from one list of styles; a callback that returns only `.className` drops the `style` half of `stylex.props()`, and with it the inline variable of every dynamic style in the merge
- **State on an ancestor** (`group-*`) is `stylex.when.ancestor()` plus a marker. Markers only compile inside a `.stylex.ts` file, so the shared ones are in `src/theme/markers.stylex.ts`
- **State on DOM we don't render** (a consumer's `<svg>` inside a button, `aria-expanded` written by Base UI) is a plain-CSS rule wrapped in `:where()` so it carries zero specificity and any explicit style still wins. `interop.css` reads `--arene-icon-size`, which the component sets through StyleX

Shared styling conventions:

- **`:has()` is off the browser floor.** `browserslist` in `apps/web/package.json` names `firefox >= 120` and `:has()` landed in 121. For focus-within rings, icon padding and choice cards, use React state from a `focus` event that bubbled from the control (`useFocusVisible` in `@ui/lib/focus-visible`), a prop (`iconPosition`, `checked`), or a context the ancestor publishes
- **A repeated state is a shared style.** The focus ring, the `:focus-within` ring, the ring a component paints from React state, the invalid ring, the disabled dim, the read-only field (`fieldReadOnly`), the choice hover edge (`choiceHover`), the well and its keys (`well`, `wellSm`, `wellItem`), the tray and its panels (`tray`, `trayStack`, `trayPanel`, `trayPanelRim`), the popup exit (`popupExit`), the status tints (the separate `status` export) and the two popup surfaces are `states` in `src/theme/states.ts`, merged into a component's own `stylex.props()` call. A component's exported style map points at the shared style rather than copying it, so `checkboxStyles.disabled` stays a key a consumer can use
- **A control's resting border colour is `--arene-border-color`.** A later StyleX style replaces a property with every one of its conditions, so a variant writing a flat `borderColor` would take `states.focusRing`'s `:focus-visible` entry with it. The shared ring reads the resting colour from the variable, and the base style or the variant sets it. A part that genuinely wants a different border on focus (a destructive button) spells both conditions itself
- **Merge order is a mechanism.** `invalid` is merged before `checked` in the checkbox, radio and switch, so a selected invalid control keeps the primary fill and shows only the destructive ring. No `:not()` is involved; when order carries meaning, the component note says so
- **A context is declared in the file that reads it.** `ButtonGroupContext` lives in `button.tsx`, `InputGroupContext` in `input.tsx`, so the control stays pasteable without the group. An ancestor's facts (orientation, variant, alignment) travel down through context because StyleX has no ancestor selector; a child that has to pull toward an edge or square a corner reads the context itself
- **Base UI writes geometry inline**: popup width and height, tab indicator rects, slider thumb offsets, the progress width, the scroll-area thumb length. The component names only the property that transitions and reads the rest as literal `var()` strings; a `transition-all` would animate values that never change
- **An interactive part styles itself.** A part that may be a link or a button is rendered as one through `render` and keys its hover, cursor and ring on `:is(a, button)` in its own StyleX; a trigger laid over a part paints its own fill. A parent never learns about an interactive child, and no component exports a style for a consumer's wrapper
- **`xstyle` rejects an entry holding only custom properties.** `StyleXStyles` is a weak type to TypeScript, and an entry with no standard property shares nothing with it. Such a variable goes in `style` on the component, or in the same `stylex.props()` call on the consumer's own element; the variables arene reads (`--arene-icon-size`, `--arene-shimmer-*`) inherit, so either reaches the part
- **Slot names go on both the primitive and its `render` element.** Base UI merges the two and the rendered element's props win, so a `render={<Button />}` would otherwise come out as `data-slot="button"`
- **Children report upward in `useLayoutEffect`**, never during render, so prerendered HTML carries the defaults and hydration agrees with it
- **Reduced motion is `0s`**, except where the motion is the message: the spinner, the skeleton sweep and the indeterminate progress sweep keep moving, and the skeleton and progress swap their sweeps for an opacity pulse
- **Field state comes from Base UI.** `Field` wraps `Field.Root`; controls read its callback state. `field-state.ts` publishes that state for layout parts and preserves explicitly requested invalid styling while disabled, because Base UI clears validity for disabled controls. `FieldContext` holds only layout.
- **Direction.** arene is left-to-right only, and Installation says so. Prefer logical properties anyway, because they cost nothing; DirectionProvider and mirrored glyphs are not provided.
- **Forced colours.** Every shared ring in `states.ts` carries a transparent 2px outline under the same condition as its box-shadow, so Windows High Contrast paints a focus ring where it strips shadows. A part that shows state only by a fill (the radio dot, the switch thumb, indicators, separators, highlighted and pressed items) has a rule in the `forced-colors` block at the end of `interop.css`, selected by `data-slot` and state attributes
- **Disabled and invalid come from Base UI state.** Base UI renders some parts `focusableWhenDisabled`, which writes `aria-disabled` and never `disabled`, so a `:disabled` rule silently misses them. Use `state.disabled && states.disabled`, or `states.disabledFocusable` for a part that stays focusable. Invalid goes through `isInvalid()` in `@ui/lib/field-state`, because `aria-invalid` arrives as a boolean or a string and `"false"` is truthy

## Changelog (apps/web)

`/changelog` is one route, `src/routes/_shell/changelog.tsx`, rendering `releases` from `src/lib/changelog.ts`, newest first. A release is a date, a title, a summary, an optional screenshot and a list of changes, each `breaking`, `added`, `changed` or `fixed`, linking a docs slug when it names one. A `breaking` change must carry `migration`, the edit a consumer makes, rendered under it. Consumers own their copies and update with `add --diff`, so any change to a component's props, `data-slot` names, exported style keys or token names gets a changelog line in the same commit.

- Screenshots are `public/changelog/<id>-light.webp` and `-dark.webp`. Both are rendered and `globals.css` hides one by `data-scheme-image`, using the `.dark` rule plus `prefers-color-scheme` twin, because a `<picture>` media query cannot follow the theme toggle
- `scripts/changelog-shots.mjs` takes them at 2x over the Chrome DevTools protocol, with the dev server running (`node scripts/changelog-shots.mjs` from `apps/web`). A shot is a docs page's viewport or one of its preview stages, cropped a few pixels inside the stage's edge. Its `width` and `height` in `changelog.ts` must match the file, or the image box shifts as it loads

## App shell (apps/web)

The docs shell is the design system's own `Sidebar`: `routes/_shell/route.tsx` is `SidebarProvider` → `SiteHeader` + `DocsSidebar` + `SidebarInset`, and two variables, `--header-height` on `:root` and `--arene-sidebar-width` on the provider, are the whole grid. Why the header's brand cell draws the rail's edge and is the peek zone, how a collapsed rail survives a reload without a flash, and why search loads the way it does: `apps/web/notes/app-shell.md`.

## Static prerendering

`tanstackStart({ prerender: { … } })` in `vite.config.ts`. Static routes are discovered automatically; `/docs/$` is not, but the sidebar links every page, so the crawler follows them out of any docs page and renders those too. Output lands in `apps/web/dist/client/<path>/index.html`.

The crawler follows every link, including cross-page fragments (`/docs/theming#dark-mode`). `prerender.filter` skips any path with a `#`, but TanStack adds crawled pages to the sitemap before it filters them, so `sitemapFix()` also drops fragment URLs.

Anything unreachable by a link — drafts behind a filter, routes entered programmatically — needs an explicit `pages` entry on the plugin.

The not-found page is a real route, `routes/404.tsx`, prerendered through a `pages` entry with `outputPath: "/404.html"` so it lands where static hosts look for it; the root's `notFoundComponent` renders the same `NotFound` in the app. `__root.tsx` leaves `<Scripts />` out when `/404` is matched, so `404.html` is a static document. A host serves that file at whatever URL was missing, and hydrating there fails: the dehydrated matches end in `/404`, the client matches only the root for the unknown path, and the router throws before React can keep the prerendered markup, which blanks the page. A not-found route cannot be prerendered in its place, because the prerenderer fails the build on a response that is not `ok`. The plugin also writes `sitemap.xml` (`sitemap.host` is `siteConfig.url`); redirects, `/404` and the trailing-slash twins of the index routes are excluded through their `pages` entries, and `public/robots.txt` points at it. Per-page titles, canonical URLs and social tags come from `pageHead()` in `src/lib/page-head.ts`

Redirects take two halves, because a static host has no router to run:

- `routes/_shell/docs/index.tsx` throws `redirect()` from `beforeLoad`, which covers dev, SSR and in-app clicks on any `<Link to="/docs">`
- `plugins/docs-index-redirect.ts` writes `dist/client/docs/index.html` as a meta-refresh document for cold visits, and the matching `prerender.filter` keeps `/docs` out of the crawl. Without the filter the crawler _follows_ the 302 and writes the button page's HTML at `/docs` — a page whose dehydrated router state disagrees with the URL it was served from
- Both read the target from `docsEntryPath` in `src/config/site.ts`, which is why `vite.config.ts` imports from `src/`. Adding a redirect means one entry in the `redirects` array there; nothing else changes

Fumadocs' `loader()` / source API is not used. Slugs and ordering come from `src/lib/docs.ts`, the TOC from the compiled MDX's own `toc` export via `src/lib/doc-content.ts`. Reintroducing `loader()` means reintroducing `collections/server`, which is server-only — keep it to build-time work (sitemap, search index) and out of route loaders.

In dev, TanStack Router's `HeadContent` removes its SSR stylesheet `<link>` on hydration and hands over to Vite's JS-injected styles. During that handover the `@layer arene.base` rule that colors every border is briefly not applied, so borders can flash. It's dev-only: the production `HeadContent` has no such effect and the stylesheet stays a blocking `<link>`.

## SEO and agent discovery

- `pageHead()` in `src/lib/page-head.ts` writes each page's title, description, canonical, Open Graph and Twitter tags. A docs page passes `article`, which adds `og:type=article`, `article:section`, a `TechArticle` + `BreadcrumbList` JSON-LD graph (TanStack's `{ "script:ld+json": … }` meta entry), `<link rel="alternate" type="text/markdown">` to its `.md` twin and `rel="describedby"` to `llms.txt`. The home route adds the site graph, `homeStructuredData` (`WebSite`, `Organization`, `SoftwareSourceCode`). Site-wide tags live in `__root.tsx`, fed by `siteConfig`
- TanStack keeps **one meta per `name`/`property`**, so the two `theme-color` tags (one per scheme) are written as JSX in `__root.tsx`, after `<HeadContent />`, not in `head()`
- `public/og.png` is rendered from `scripts/og.html` with headless Chrome at 1200×630, the size `__root.tsx` declares. Edit the HTML and re-render; don't edit the PNG. From `apps/web`, after `pnpm install` (the fonts load from `packages/ui`'s `@fontsource` install):

  ```bash
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu \
    --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 \
    --screenshot=public/og.png "file://$PWD/scripts/og.html"
  ```
 A page with its own card passes `image` to `pageHead()`, which overrides the root's `og:image` and `twitter:image`; `/studio` uses `public/og-studio.png`, rendered the same way from `scripts/og-studio.html`. `favicon.ico` and `apple-touch-icon.png` are rasterised from `favicon-light.svg`
- `public/robots.txt` welcomes everyone, names the AI crawlers in their own group (a crawler obeys only the most specific group that matches it, so that group repeats the rules) and carries `Content-Signal: search=yes, ai-input=yes, ai-train=yes`
- `plugins/agent-discovery.ts` serves `/.well-known/agent-skills/index.json` (Agent Skills discovery, with a SHA-256 digest of each skill computed at build). The skills come from `plugins/agent-skills.ts`: every folder under `public/.well-known/agent-skills/`, plus the repo skills named in `PUBLISHED_REPO_SKILLS` (`arene-design-language`), which the plugin serves in dev and emits in the build from `.claude/skills/<name>/SKILL.md`, so one file serves both the repo's agents and consumers'. A skill's `name` must match its folder or the build fails and emits `_headers`: discovery `Link` headers on `/`, a Markdown `alternate` on each docs page, `rel="canonical"` back to the HTML on each `.md`, immutable caching for `/assets/*`, the registry rule on `/r/*` (see **Registry**), and `/.well-known/api-catalog`, an RFC 9727 linkset whose `item` is the registry catalog, described by shadcn's schema and documented by Installation, linked from `/` with `rel="api-catalog"`. The docs rules are written once per slug depth with `:placeholder` segments (`/docs/:p1/:p2`), not once per page, because Cloudflare rejects a `_headers` file with more than 100 rules and two rules per page passed that at about fifty pages. Every `.md` also matches its page's rule, so its own rule starts with `! Link` to drop the inherited `alternate` before setting `canonical`. Placeholders in header values are Cloudflare syntax; Netlify would need the per-page form back. Vercel ignores the file, so deploying there means moving these into `vercel.json`
- The `arene` skill is consumer-facing: how an agent installs (CLI first, copy as the fallback) and styles arene components. It is not the repo's own `.claude/skills`. Update it when the install flow or the `xstyle` rules change. An agent finds the skills without being told: `llms.txt` lists them under **Agent skills** before the quick setup, every page's `.md` and `llms-full.txt` open with a line telling agents to read them, and the `arene` skill sends its reader to `arene-design-language` before any UI work
- `sitemapFix()` (same file) rewrites TanStack's sitemap after its post-build step. TanStack writes the namespace as `https://www.sitemaps.org/…`, but the protocol defines the `http://` URI and parsers compare it exactly. It also dates each docs URL by the last commit touching the page or any source it embeds (`sourcesEmbeddedBy`), rather than by the build. It must stay `enforce: "post"` and after `tanstackStart` in the plugin array, or it runs before the sitemap exists
- Canonicals have no trailing slash, but a page is written as `<path>/index.html`. A host's default pretty-URL handling redirects `/docs/x` to `/docs/x/` (Cloudflare's `auto-trailing-slash` does), so the canonical points at a redirect. `wrangler.jsonc` sets `assets.html_handling: "drop-trailing-slash"` for this reason; on Vercel it would be `trailingSlash: false`
- Markdown content negotiation is `apps/web/worker/index.ts`. A request whose `Accept` ranks `text/markdown` at least as high as `text/html` gets the page's `.md` twin (`/` gets `llms.txt`, `/docs` the entry page). `/index.md`, the path agents probe for a site's Markdown home, is answered by the Worker with `llms.txt` whatever the `Accept`. It is not a built file: production assets answered 404 for a built `index.md` that the binding could still fetch, with `Link: rel="canonical"` back to the HTML. Every response it handles carries `Vary: Accept`, and an unknown path answers 404 with `404.html`, or with a short Markdown body when Markdown was asked for. `run_worker_first` in `wrangler.jsonc` sends only `/`, `/index.md`, `/docs` and `/docs/*` (minus the `.md` files and the search index) through it, so assets, `.md`, `/r/*` and `/.well-known/*` stay free static requests; `not_found_handling` is `none` so unmatched paths reach it too. Asset responses fetched through the `ASSETS` binding keep their `_headers` rules

## Deployment

The site is a Cloudflare Worker named `arene`, configured in `apps/web/wrangler.jsonc`. It serves `dist/client` as built, `_headers` included, and runs a small script, `worker/index.ts`, only on page routes for Markdown negotiation and the 404 (see **SEO and agent discovery**); a script runs on Cloudflare's free plan, where the zone's own Markdown for Agents needs Pro. The site lives at `www.arene.style`, and `siteConfig.url` and every published URL use it. Both `www.arene.style` and `arene.style` are custom domains of the Worker, with `workers_dev` off, so no second copy of the site gets indexed. The apex is bound only so it has a DNS record and a certificate: a wildcard redirect rule on the zone, set in the dashboard, sends every `https://arene.style/*` path to the same path on `www` with a 301 before the Worker runs. Removing the `www` custom domain removes its DNS record, and the redirect then lands on a 530.

- `.github/workflows/ci.yml` runs lint, `fmt:check`, `check-types`, knip, the web tests and the build on every push and pull request. Two jobs then use the built site: `browser` serves `dist/client` statically (`e2e/serve.ts`) and runs Playwright, which fails on a console error or hydration warning on any prerendered page, on an axe violation (WCAG 2.2 AA) on any component page in light or dark, and on a `/_serverFn` request during client navigation; `registry` runs `scripts/registry-e2e.sh` against the same server, adding every published component to a scratch app. Deploy waits for both. The checkout uses `fetch-depth: 0` because `sitemapFix()` dates pages from git history, and a shallow clone would date every page by the last commit. The build output becomes an artifact with `include-hidden-files`, which keeps `.well-known/` in it.
- A push to `main` deploys that artifact with `wrangler deploy` through the `production` GitHub environment. A pull request from this repository gets a Workers Preview named `pr-<number>` and a comment with its URL. `preview-cleanup.yml` deletes the Preview when the pull request closes. Pull requests from forks get the checks but no Preview, because they cannot read the secrets.
- The repository secrets are `CLOUDFLARE_API_TOKEN` (an account token with Workers Scripts Edit, plus Zone → Workers Routes Edit and DNS Edit on the `arene.style` zone for the custom domains) and `CLOUDFLARE_ACCOUNT_ID`.
- `public/.assetsignore` keeps files out of the upload. It lists `pages.json`, a TanStack prerender manifest that isn't part of the site.
- `wrangler dev` from `apps/web` serves the built `dist/client` the way production does. It is the quickest way to check `_headers`, redirects or the 404 page before a deploy. The `compatibility_date` cannot be later than the date the installed `workerd` supports.

## Key conventions

- Apps import shared UI via `@ui/base/*` and tokens via `@ui/theme/*`
- New components live in `packages/ui/src/base/` and follow the existing Base UI and StyleX conventions.
- `code-block`, `files` and `steps` lean on `packages/ui/mdx.css`; every component leans on `theme.css` and most on `interop.css`. A consumer pasting one needs those stylesheets too, so its install steps have to say so
- `scroll-fade-x` / `scroll-fade-y` (used by `code-block`) live in `packages/ui/interop.css`, vendored from `shadcn/tailwind.css` with Tailwind's `--spacing` arithmetic resolved. Also in `interop.css`: the `@property` registrations those masks need, `no-scrollbar`, drawer gesture rules (popup and panel end states come from `transitionStatus` in the component), and the zero-specificity `:where(.arene-icons) svg` rule that sizes icons a component doesn't render
- TypeScript configs extend `@arene/typescript-config/base.json` or `react-library.json` (the only two presets — everything is TanStack Start, there is no Next.js preset)
- Each workspace has `lint`, `fmt`, `fmt:check`, `check-types` scripts
- Dependencies must be at least 7 days old — `minimumReleaseAge: 10080` in `pnpm-workspace.yaml` guards against freshly-published malicious releases. Installing a newer version fails with `ERR_PNPM_NO_MATURE_MATCHING_VERSION`; wait it out, or add the package to `minimumReleaseAgeExclude` if the bump is urgent
- StyleX compiles through `@stylexjs/unplugin/vite`, **first** in the plugin array. It has no `include`: it transforms any module importing `@stylexjs/stylex`, and `packages/ui` ships raw TSX, so the workspace source compiles in the app's build with no build step of its own
- In dev, `__root.tsx` writes the plugin's two tags by hand, since Start renders no `index.html`. The runtime must be `/@id/virtual:stylex:runtime`, which Vite serves with `import.meta.hot`. `/virtual:stylex.js` is the same script served raw: it fetched the sheet once and never heard `stylex:css-update`, so anything compiled later (a page reached by client navigation, a style edit) stayed unstyled until a reload
- `environments.client.optimizeDeps.entries` scans `src/**`. Start's own entries resolve into `node_modules`, which the scanner skips, and demos are reachable only through MDX, so packages were discovered by requests instead; opening the React Hook Form page re-bundled the deps and reloaded it
- The plugin needs `aliases` and `unstable_moduleResolution.rootDir` in `vite.config.ts`, separately from Vite's own `resolve.tsconfigPaths`. A `defineConsts`/`defineVars` value is keyed by its module's resolved path, so a missing compiler alias throws. An alias pointing at the wrong existing file leaves an undefined hashed `var()` in the CSS, which `stylexTokenCheck` rejects
- `useCSSLayers: { before: ["arene.base"] }` puts `theme.css`'s reset layer under every atomic layer; the compiled var rules land in `@layer priority1`, which `var()` reads don't care about. Drop the option and an unlayered `* { margin: 0 }` beats every StyleX declaration regardless of specificity
- `light-dark()` must survive **two** lightningcss passes: the StyleX compiler's (targets from `browserslist` in `apps/web/package.json`) and the CSS minifier's (`build.cssTarget` in `vite.config.ts`). Both are pinned to Baseline 2024. Lower either and the function is downleveled into a space-toggle polyfill whose `--lightningcss-*` helpers only exist where a `color-scheme` declaration was minified in the same pass — true in the production bundle, never in dev, where every token then computes to two colors and silently drops. The symptom is a page with no grays and black borders
- StyleX rules are linted by `@stylexjs/eslint-plugin`, loaded into oxlint via `jsPlugins` in `.oxlintrc.json` (alpha oxlint feature, Node ≥22.18). The plugin is a root devDependency and knip can't see JSON-config references, so it's in the root `ignoreDependencies` in `knip.json`
- `arene/font-size-leading` in `scripts/stylex-lint.mjs` is loaded through `.oxlintrc.json`. It rejects `fontSize` without `lineHeight` inside StyleX creates so the type scale keeps its paired leading.
- `apps/web/plugins/stylex-token-check.ts` checks emitted CSS for undefined hashed StyleX variables. It catches compiler aliases pointing at the wrong existing file, which otherwise leave unstyled declarations.
- Theme deps (`@fontsource/*`) belong to `packages/ui` only — `theme.css` pulls them in, so apps must not re-declare them
- `apps/web/plugins/rehype-highlights.ts` is the single highlighting pipeline. `@pierre/highlights` tokenizes with GitHub light/dark themes at build time. `@shikijs/core` only renders those tokens to HAST so Fumadocs' metadata, icons and notation transformers keep working; no Shiki tokenizer is initialized. `rehypeCodeOptions: false` disables the default highlighter. Each fence's token tree reaches MDX as one HTML string, `<code dangerouslySetInnerHTML>`, not as elements: compiled as JSX every token was its own `jsx(span, { style })` call, 1.2 MB of JavaScript and a 4.5 MB dev source map for the button page. Nothing reads the tokens as React children; the copy button and the package-manager prefix work off the DOM
- The shell — fixed header, fixed rail, content offset — is described under **App shell**. `SiteHeader` renders once in `__root.tsx`; routes render page content only
- `knip.json` treats every file under `packages/ui/src` and `packages/icons/src` as an entry point, because they are library surface. Knip therefore catches unused _dependencies_ and orphaned files, but will never flag a component merely because `apps/web` doesn't render it — that is by design, not a gap
- Knip can't parse CSS or tsconfig aliases, so `@arene/ui` and `@arene/icons` are in `ignoreDependencies` for `apps/web`, and `@fontsource/*` for `packages/ui`. Don't "clean up" any of them from `package.json`
