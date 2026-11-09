---
name: carbon
description: Add carbon components to a React project. carbon is a copy-and-paste design system built on Base UI and StyleX, documented at carbon.style. Use when the user asks to install, add, use or restyle a carbon component, or to set up carbon's theme tokens.
license: MIT
metadata:
  homepage: https://carbon.style
  index: https://carbon.style/llms.txt
---

# carbon

carbon has no package. You install a component by copying its source into the
project. Every docs page lists the dependencies to install and carries the
component's full source, with imports already written for a consumer project.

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
`tokens.stylex.ts` and `theme.css` in the project. If they are missing, follow
`https://carbon.style/docs/installation.md` in order. For a Vite + React +
TypeScript project, with paths relative to `src/`:

1. `npm install @stylexjs/stylex @base-ui/react clsx @fontsource/geist-sans @fontsource/geist-mono`
   and `npm install -D @stylexjs/unplugin`.
2. In `vite.config.ts`, put `stylex()` from `@stylexjs/unplugin/vite` first in
   `plugins`, with `aliases: { "@/*": [path.join(import.meta.dirname, "src/*")] }`
   and `useCSSLayers: { before: ["carbon.base"] }`. Add
   `resolve: { tsconfigPaths: true }` and
   `build: { cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"] }`.
3. Set `browserslist` in `package.json` to `chrome >= 123`, `edge >= 123`,
   `firefox >= 120`, `safari >= 17.5`. Lower targets break every `light-dark()`
   token in development.
4. In `tsconfig.app.json`, map `"@/*"` to `["./src/*"]`. In
   `tsconfig.node.json`, set `"module": "esnext"` and
   `"moduleResolution": "bundler"`, or `tsc -b` rejects the StyleX plugin.
5. Paste `styles/theme.css`, `styles/interop.css`, `theme/tokens.stylex.ts`,
   `theme/breakpoints.stylex.ts`, `theme/markers.stylex.ts`, `theme/states.ts`,
   `lib/state-styles.ts` and `lib/field-state.ts` from that page.
6. Delete the template's `src/index.css`, then import `./styles/theme.css` and
   `./styles/interop.css`, in that order, at the top of `main.tsx`.

These failures are silent. When the compiler cannot resolve a token, it drops
the declaration and the build still passes. Check the setup by rendering a
component, not by building. The first `vite` start can show an "Invalid empty
selector" overlay from the StyleX plugin; reload once.

## Adding a component

1. Fetch `https://carbon.style/docs/components/<name>.md`.
2. Run the `npm install` command from its Installation section with the
   project's package manager.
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
