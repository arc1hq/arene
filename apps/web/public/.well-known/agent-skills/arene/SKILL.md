---
name: arene
description: Add arene components to a React project. arene is a design system built on Base UI and StyleX whose components are source files, added with the shadcn CLI from the @arene registry or copied from arene.style. Use when the user asks to install, add, use or restyle a arene component, or to set up arene's theme tokens.
license: MIT
metadata:
  homepage: https://www.arene.style
  index: https://www.arene.style/llms.txt
---

# arene

arene has no package. A component is a source file in the project, and the
project owns it. Add components with the shadcn CLI from the `@arene` registry
at `https://www.arene.style/r/{name}.json`. Every docs page also lists the
dependencies and carries the full source, for copying by hand when the CLI is
not an option.

## Read the docs as Markdown

- Index of every page: `https://www.arene.style/llms.txt`
- Any page as Markdown: its URL plus `.md`, e.g.
  `https://www.arene.style/docs/components/button.md`
- Every page in one file: `https://www.arene.style/llms-full.txt`. It is about
  1.3 MB, so fetch the single page you need instead when you can.

Fetch the Markdown page rather than the HTML one. It holds the same source
blocks with no markup around them.

## First component in a project

The theme layer must exist before any component renders correctly. Check for
`theme/tokens.stylex.ts` and `styles/theme.css` in the project. If they are
missing, follow `https://www.arene.style/docs/installation.md`. For a Vite +
React + TypeScript project, with paths relative to `src/`:

1. Run `npx shadcn@latest add https://www.arene.style/r/init.json`. It writes
   `components.json`, `styles/theme.css`, `styles/interop.css` and `theme/*`,
   and installs StyleX, the fonts and `@stylexjs/unplugin`. Never run
   `shadcn init`, which requires Tailwind. Adding a component never writes the
   theme; this step does. If `components.json` already exists, run
   `npx shadcn@latest registry add @arene=https://www.arene.style/r/{name}.json`,
   `npx shadcn@latest add @arene/theme` and
   `npm install -D @stylexjs/unplugin` instead, and set `"rsc": true` in it.
   Never add arene to a project with shadcn/ui components: the file names and
   `:root` variables are the same, and arene's overwrite theirs.
2. In `vite.config.ts`, put `stylex()` from `@stylexjs/unplugin/vite` first in
   `plugins`, with `aliases: { "@/*": [path.join(import.meta.dirname, "src/*")] }`
   and `useCSSLayers: { before: ["arene.base"] }`. Add
   `resolve: { tsconfigPaths: true }` and
   `build: { cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"] }`.
3. Set `browserslist` in `package.json` to `chrome >= 123`, `edge >= 123`,
   `firefox >= 120`, `safari >= 17.5`. Lower targets break every `light-dark()`
   token in development.
4. In both `tsconfig.json` and `tsconfig.app.json`, map `"@/*"` to
   `["./src/*"]`. The CLI reads the root file; without it, components land in
   a literal `@/` folder. In `tsconfig.node.json`, set `"module": "esnext"` and
   `"moduleResolution": "bundler"`, or `tsc -b` rejects the StyleX plugin.
5. Delete `src/index.css` and its import, then import `./styles/theme.css` and
   `./styles/interop.css`, in that order, at the top of `main.tsx`.

The CLI cannot make edits 2 to 5, so make them yourself. Without the CLI, step
1 becomes the installs and file copies under **Manual** on the installation
page.

A missing compiler alias throws. An alias pointing at the wrong existing file
can leave an undefined hashed `var()` in the CSS. Add the lint and token build
checks from `https://www.arene.style/docs/styling.md#lint-and-build-checks`.
Render a component to check the setup too. The first `vite` start can show an
"Invalid empty selector" overlay from the StyleX plugin; reload once.
The setup is written and tested for Vite. Other bundlers are not documented.

## Adding a component

Run `npx shadcn@latest add @arene/<name>` with the project's package manager.
The CLI also adds the arene components and helpers it imports, installs npm
dependencies and rewrites imports to the aliases in `components.json`.
`--diff <path>` (e.g. `--diff src/components/ui/button.tsx`) shows what changed
upstream since; without a path it shows only the first five files.
`--overwrite` replaces the component and the arene components and helpers it
pulls in, never the theme files, so local token edits survive. Theme updates
come from `npx shadcn@latest add @arene/theme --overwrite`, which replaces
those edits. Merge missing entries in existing theme files before using an
updated component, or add missing modules without overwriting local files.
Once `@arene` is in `components.json`, `npx shadcn@latest mcp` can search and
add arene components too.

Without the CLI:

1. Fetch `https://www.arene.style/docs/components/<name>.md`.
2. Run the `npm install` command under **Manual** in its Installation section.
3. Paste the source block into `components/ui/<name>.tsx`.
4. Pages that name other files (`mdx.css`, another component) need those too.
   Install a component's arene dependencies before the component itself.
5. Adjust the `@/components/ui/*`, `@/theme/*`, `@/lib/*` and
   `@/components/icons/*` imports if the project keeps those files elsewhere.

## Writing UI

Read and follow the `arene-design-language` skill at
`https://www.arene.style/.well-known/agent-skills/arene-design-language/SKILL.md`
before building a page or a component. It covers insets, nested corners,
alignment, page layout, light, hierarchy and motion, and ends with a
screenshot check to run before you call a page done.

Read the guides before styling:

- `https://www.arene.style/docs/styling.md`
- `https://www.arene.style/docs/layout.md`
- `https://www.arene.style/docs/theming.md`
- `https://www.arene.style/docs/color.md`
- `https://www.arene.style/docs/radius.md`
- `https://www.arene.style/docs/shadows.md`

Use Stack for one axis, Grid for columns and Container for centered padded
content. Parents own padding and gaps; children have no margins. Text inherits
unless an axis is set. Heading takes its default size from `level`, and `size`
overrides it.
Use a cohesive `stylex.create()` entry for mixed layout and appearance.

Override with `xstyle`, merged last. `className` is a plain CSS hook with no
conflict resolution; `style` is inline CSS for runtime values. Merge every
StyleX style for an element in one `stylex.props()` call. Never concatenate
two results, and preserve both its class and inline style.

A shared style replaces a whole entry or carries shared behaviour. Do not
split typography, color or width out of a mixed entry to make utilities.
Use tokens, always pairing `fontSize` with `lineHeight`. Exported maps such as
`textStyles` and `buttonStyles` can be reused through `xstyle`.

`width` tokens belong inside mixed entries. `widths` from `theme/widths.ts`
supplies full-width capped styles. `visibility` from `theme/visibility.ts`
names both hidden and visible display states, because a merge replaces the
whole property and all its conditions. Breakpoints are keys inside property
values. Reuse `states` for focus, invalid and disabled styles; controls set
`--arene-border-color` for their resting border. Keep reduced-motion durations
at `0s` and use the tokens' `light-dark()` colors.

To enforce the styling rules, run `npx shadcn@latest add @arene/lint`. It
writes `scripts/stylex-lint.mjs` and an `.oxlintrc.json` that loads it with the
StyleX rules, and installs oxlint and `@stylexjs/eslint-plugin`. If the project
already has an `.oxlintrc.json`, decline the overwrite and merge the `jsPlugins`
and `rules` from the Styling guide instead. Run `npx oxlint` to check. The
unresolved-token Vite plugin is not in the registry; copy it from the Styling
guide.
