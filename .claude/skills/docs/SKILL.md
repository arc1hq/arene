---
name: docs
description: Write and maintain carbon component documentation and demos. Use when adding or changing a component page, its installation instructions, examples, or API reference.
---

# Component docs in carbon

Carbon ships through copy and paste from its docs. Keep the component, its examples, and its page consistent so a reader can install and use what the page shows.

For component and styling changes, follow the `design` and `stylex` skills. MDX and registry mechanics are documented in `CLAUDE.md`.

## Working from the implementation

Start with the component, its note under `packages/ui/notes/`, and nearby docs pages. Check the installed Base UI types and official reference when behavior or inherited props are unclear. If the user supplies an external reference, adapt it to carbon's API and conventions; the reference does not determine which features or sections carbon must ship.

Update examples and API documentation when changing public behavior. Put implementation reasoning in the component note when it will help future maintenance. Source files carry no comments. Keep instructions needed to use the component on the page itself.

## Demos

Demos live in `apps/web/src/registry/demos/`. Each file exports a default component and is named by its basename; there is no manifest. `remarkRegistrySource` imports it into the page that previews it. Use `<name>-demo.tsx` for the main example and descriptive suffixes for other examples.

- Show realistic usage with enough context to make the behavior clear. Use state when the example needs it.
- Use `HStack` and `VStack` for layout, and `xstyle` for styling overrides.
- When demonstrating a prop's variants, show each supported value. Choose behavior examples based on what readers need to understand.
- Demo source is also installation material. Import shared UI through `@ui/*` and icons through `@icons/*`; avoid app-only helpers that a reader cannot copy. React and external dependencies are fine when the example needs them and the page explains installation.
- Give controls accessible labels and show the appropriate Field or Form composition when relevant.

## Page structure

Component pages live in `apps/web/content/docs/components/<name>.mdx`. Frontmatter contains `title`, a short `description` and `group: Components`, which places the page in the rail (group order is `docsGroupOrder` in `src/config/site.ts`). Leave `order` out so components stay A to Z.

Use an existing component page as a starting point. A typical page has a main preview, installation, usage, feature examples, and an API reference. Organize the examples around the component's actual behavior rather than reproducing another library's section list.

`<ComponentPreview name="<demo-basename>" />` includes the live example and its source. `<ComponentSource name="<component-basename>" />` embeds the component source. The build checks that these references resolve.

### Installation

Use `<Steps>` and `<Step>` for dependencies, shared setup, source, and import-path adjustments.

- Write shell commands in npm form. The MDX plugin expands a lone `npm install` line into package-manager tabs.
- Derive dependencies from the component and its local helpers. Link to any other carbon components it imports.
- Link to `/docs/installation` for the token layer and compiler. Name required helpers such as `state-styles.ts` or `field-state.ts`.
- Name `interop.css` when the component relies on icons, scroll masks, or other interop rules. Name `mdx.css` when needed.
- Embed the real source with `ComponentSource` rather than maintaining another copy in the page.

### API reference

Link to the underlying Base UI reference for inherited props. Document carbon's additions and changed defaults in Prop / Type / Default tables, using types and defaults from the source. Mention `render`, `xstyle`, `className`, and inline `style` where supported.

Document the exported style map and the useful data attributes, including each public `data-slot`. Keep the API reference proportionate to what the wrapper adds.

## Voice

Write for a developer using the component. Use short, direct sentences, concrete prop names, and sentence-case headings. Explain a constraint when it affects correct use; avoid implementation history and promotional language.

A sentence before an example is usually enough. Use `:::note` for a non-obvious usage constraint and `:::warn` when an action would break something. Put design rationale in the component note unless the reader needs it to use the API.

## Verification

Check that installation instructions match imports and that examples match the public API. Run formatting checks for prose changes and `pnpm build` when MDX or registry references change. For component or demo changes, also run lint and type checks, and check affected behavior in the browser, including keyboard use, both color schemes, and reduced motion where relevant. Check client navigation against a statically served build when routes change.
