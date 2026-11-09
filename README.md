# carbon

The design system behind [arc1.io](https://arc1.io) — shared UI primitives, an icon library, and the docs site that documents them.

Components are documented at [carbon.style](https://carbon.style), each with its dependencies and full source. Copy one into your project and you own it from there.

## Structure

```
apps/
  web         TanStack Start docs site consuming the design system

packages/
  ui          Design system — base components, layout primitives, theme tokens
  icons       Custom SVG icon components
  typescript-config   Shared tsconfig presets
```

## Getting Started

```bash
pnpm install
pnpm dev
```

## Commands

| Command            | Description                                  |
| ------------------ | -------------------------------------------- |
| `pnpm dev`         | Run all apps in parallel                     |
| `pnpm dev:web`     | Run only `apps/web`                          |
| `pnpm build`       | Production build                             |
| `pnpm lint`        | Lint all workspaces                          |
| `pnpm fmt`         | Format all files                             |
| `pnpm check-types` | Typecheck all workspaces                     |
| `pnpm knip`        | Find unused files, exports, and dependencies |
| `pnpm clean`       | Clear build caches                           |

## Usage

Consumers import components through the `@ui/` and `@icons/` tsconfig path aliases:

```ts
import { Button } from "@ui/base/button"
import { color, space } from "@ui/theme/tokens.stylex"
import GitHubIcon from "@icons/GitHubIcon"
```

And the token layer through CSS:

```css
@import "@carbon/ui/theme.css";
```

## Tech Stack

- **Monorepo** — [Turborepo](https://turbo.build) + [pnpm](https://pnpm.io) workspaces
- **Framework** — [TanStack Start](https://tanstack.com/start)
- **Styling** — [StyleX](https://stylexjs.com), compiled to atomic CSS
- **Components** — [Base UI](https://base-ui.com)
- **Linting** — [oxlint](https://oxc.rs)
- **Formatting** — [oxfmt](https://oxc.rs)
- **Language** — [TypeScript](https://www.typescriptlang.org)

## License

[MIT](LICENSE)
