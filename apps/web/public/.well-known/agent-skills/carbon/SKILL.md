---
name: carbon
description: Add carbon components to a React project. carbon is a design system built on Base UI and StyleX whose components are source files, added with the shadcn CLI from the @carbon registry or copied from carbon.style. Use when the user asks to install, add, use or restyle a carbon component, or to set up carbon's theme tokens.
license: MIT
metadata:
  homepage: https://carbon.style
  index: https://carbon.style/llms.txt
---

# carbon

carbon has no package. A component is a source file in the project, and the
project owns it. Add components with the shadcn CLI from the `@carbon` registry
at `https://carbon.style/r/{name}.json`. Every docs page also lists the
dependencies and carries the full source, for copying by hand when the CLI is
not an option.

## Read the docs as Markdown

- Index of every page: `https://carbon.style/llms.txt`
- Any page as Markdown: its URL plus `.md`, e.g.
  `https://carbon.style/docs/components/button.md`
- Every page in one file: `https://carbon.style/llms-full.txt`. It is about
  1.3 MB, so fetch the single page you need instead when you can.

Fetch the Markdown page rather than the HTML one. It holds the same source
blocks with no markup around them.

## First component in a project

The theme layer must exist before any component renders correctly. Check for
`theme/tokens.stylex.ts` and `styles/theme.css` in the project. If they are
missing, follow `https://carbon.style/docs/installation.md`. For a Vite +
React + TypeScript project, with paths relative to `src/`:

1. Run `npx shadcn@latest add https://carbon.style/r/init.json`. It writes
   `components.json`, `styles/theme.css`, `styles/interop.css` and `theme/*`,
   and installs StyleX, the fonts and `@stylexjs/unplugin`. Never run
   `shadcn init`, which requires Tailwind. Adding a component never writes the
   theme; this step does. If `components.json` already exists, run
   `npx shadcn@latest registry add @carbon=https://carbon.style/r/{name}.json`,
   `npx shadcn@latest add @carbon/theme` and
   `npm install -D @stylexjs/unplugin` instead, and set `"rsc": true` in it.
   Never add carbon to a project with shadcn/ui components: the file names and
   `:root` variables are the same, and carbon's overwrite theirs.
2. In `vite.config.ts`, put `stylex()` from `@stylexjs/unplugin/vite` first in
   `plugins`, with `aliases: { "@/*": [path.join(import.meta.dirname, "src/*")] }`
   and `useCSSLayers: { before: ["carbon.base"] }`. Add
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

These failures are silent. When the compiler cannot resolve a token, it drops
the declaration and the build still passes. Check the setup by rendering a
component, not by building. The first `vite` start can show an "Invalid empty
selector" overlay from the StyleX plugin; reload once.

## Adding a component

Run `npx shadcn@latest add @carbon/<name>` with the project's package manager.
The CLI also adds the carbon components and helpers it imports, installs npm
dependencies and rewrites imports to the aliases in `components.json`.
`--diff <path>` (e.g. `--diff src/components/ui/button.tsx`) shows what changed
upstream since; without a path it shows only the first five files.
`--overwrite` replaces the component and the carbon components and helpers it
pulls in, never the theme files, so local token edits survive. Theme updates
come from `npx shadcn@latest add @carbon/theme --overwrite`, which replaces
those edits. Once `@carbon` is in `components.json`, `npx shadcn@latest mcp` can
search and add carbon components too.

Without the CLI:

1. Fetch `https://carbon.style/docs/components/<name>.md`.
2. Run the `npm install` command under **Manual** in its Installation section.
3. Paste the source block into `components/ui/<name>.tsx`.
4. Pages that name other files (`mdx.css`, another component) need those too.
   Install a component's carbon dependencies before the component itself.
5. Adjust the `@/components/ui/*`, `@/theme/*`, `@/lib/*` and
   `@/components/icons/*` imports if the project keeps those files elsewhere.

## Styling a component

- Override with `xstyle`, which takes `stylex.create()` styles and is merged
  last, so it wins.
- `className` is concatenated with no conflict resolution, so it is for plain
  CSS hooks only, never for beating a component's own declaration.
- `style` is ordinary inline CSS.
- Use the tokens (`color`, `space`, `radius`, `text` with its paired `leading`)
  from `tokens.stylex.ts` instead of raw values.
- Never concatenate two `stylex.props()` results. Merge every style in one
  `stylex.props()` call.
