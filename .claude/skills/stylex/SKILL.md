---
name: stylex
description: Authoring reference for StyleX in this repo. Use when writing or editing stylex.create styles, adding or changing theme tokens, building a component or demo that needs styling, or reviewing StyleX code.
---

# Writing StyleX in carbon

Read `stylex-core.md` in this folder first. It holds the StyleX API and its footguns, independent of any project, and is the file to copy when another project adopts StyleX. Everything below is carbon's own convention layered on top of it.

The cost model drives every rule here: identical declarations are free, distinct values are permanent rules. Keeping values on the token scale is what stops the stylesheet growing.

## The token layer

Shared design values are written once, in `packages/ui/src/theme/tokens.stylex.ts`. Themed colors are `defineVars` with `light-dark()` pairs; fixed scales (`space`, `radius`, `text`, `leading`, `tracking`, `shadow`, `ease`, `duration`, `layer`, `font`) are `defineConsts`. Breakpoints are `defineConsts` media-query strings in `breakpoints.stylex.ts`, shared markers live in `markers.stylex.ts`.

```tsx
import { color, leading, radius, space, text } from "@ui/theme/tokens.stylex" // in packages/ui: "../theme/tokens.stylex"
import { breakpoints } from "@ui/theme/breakpoints.stylex"

const styles = stylex.create({
  card: {
    padding: { default: space.s4, [breakpoints.lg]: space.s6 },
    borderRadius: radius.md,
    backgroundColor: { default: color.card, ":hover": color.muted },
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
})
```

A hardcoded radius, easing or spacing value inside `create()` is a review error; use the scale. A colour only one component uses is a named module `const` at the top of that file (`const switchThumbBg = …`), not a token. A measurement that belongs to exactly one component (a code viewport's `40rem` clamp) may be a literal in that component's block. A value used in two components, or one a `createTheme` overrides, is a token. A translucent step is `color-mix(in oklab, ${color.x} N%, transparent)` at the call site, not a token per percentage.

### Dark mode is color-scheme

`theme.css` sets `color-scheme: light dark` on `:root`, and `.light` / `.dark` pin it when the user forces a theme. Every `light-dark()` token follows. A value that differs by theme is one `light-dark()` pair, in the token module when shared or in the component's colour constant when not. `light-dark()` is color-only, so the two non-color exceptions (the theme-icon transforms in `globals.css`, the highlighter's `font-style` and `font-weight` in `mdx.css`) use a `.dark` override plus a `@media (prefers-color-scheme: dark) { :root:not(.light) … }` twin for system mode. A third one copies that shape.

### The interop group

Hand-written CSS can't read hashed variables, so the `interop` group in the token module publishes the flat names it needs (`--background`, `--border`, `--ring-50`, …) using the literal-name rule for `--` keys. Add a name there only when a plain-CSS file has to read it. Components import `color` directly.

Runtime variables are read as literal `var()` strings, including inside `calc()`: `--header-height`, `--sidebar-width` (set in `globals.css`, wrapped by `apps/web/src/styles/tokens.stylex.ts`), and Base UI's `--active-tab-*`, `--transform-origin`, `--collapsible-panel-height`. Those are runtime values, not design values.

### Type comes in pairs

`text.sm` is only the size, so a `fontSize` alone inherits the ancestor's leading and the scale loosens. Always write both: `fontSize: text.xl2, lineHeight: leading.xl2`. The leadings are unitless ratios so a nested `em` size scales its line box too. `text.compact` and `text.code` pair too: `leading.compact` is an 18px line, `leading.code` the 1.75 of a row of code-size text (a code listing's own lines are the code block's 1.625).

### Repeated states are shared styles

`src/theme/states.ts` holds the states every control writes the same way: `focusRing` and `focusWithinRing`, `ring` (the same ring with no condition on it, for a component that paints focus from React state), `rowFocusRing` (the solid `shadow.rowRing` on a borderless row, which has no border for `focusRing` to colour), `invalidRing`, `disabled`, the popup surface `popupSurface`, the list-row highlights `itemHighlight` and `itemHighlightDestructive`, the raised key `key`/`keyChecked`/`keySurface` and `keyChoice` for one at a checkbox's size, the text field `fieldSurface` and `fieldFocused` for a frame that paints its focus from React state, the `well` keys sit in, the nested popup row corner `popupItem`, the raised `iconTile`, the `trayFooter` strip a footer is raised out of, `srOnly` for text that is announced but not shown, and `positioner`. Merge them into the component's own `stylex.props()` call, and leave its exported style map pointing at them rather than copying the values:

```tsx
import { states } from "@ui/theme/states"

const sx = stylex.props(styles.root, states.focusRing, invalid && states.invalidRing, xstyle)
```

It is a plain `.ts` file: `create()` results may not share a module with `defineVars`, and `./theme/*` already exports `src/theme/*.ts`.

`states.focusRing` reads the resting border colour from `--carbon-border-color`, which the base style or the variant sets. A later style replaces a property with all of its conditions, so a flat `borderColor` in a variant would take the ring's `:focus-visible` entry with it; the variable is what keeps the two separable.

## Component API

Every exported component in `packages/ui/src/base/` takes overrides the same way:

```tsx
import type { CSSProperties } from "react"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

interface Props extends React.ComponentProps<"button"> {
  xstyle?: StyleXStyles // StyleX overrides, merged last so they win
  style?: CSSProperties // real inline CSS, for values only the runtime knows
  className?: string // plain-CSS hooks and consumer interop, concatenated, no conflict resolution
}

const sx = stylex.props(styles.base, variants[variant], xstyle)
return (
  <button
    {...sx}
    {...rest}
    className={clsx("carbon-icons", sx.className, className)}
    style={{ ...sx.style, ...style }}
  />
)
```

The prop is `xstyle`, not `style`, because `style` still does real work: Pierre Highlights' `--hls-*` variables on a code block, the TOC's measured geometry, a `Stack`'s one-off `width`. Astryx draws the same line.

`className` and `style` are both merged from the named `sx` result, never written as a second attribute beside the spread (see the footguns in `stylex-core.md`). Our own code passes only static hook classes through `className`: `not-typeset`, `mdx-scrollbar`, `carbon-icons`, `scroll-fade-x`, `no-scrollbar`. Anything that must beat a component's own declaration goes through `xstyle`.

Two `stylex.props()` results never share one class attribute. That rules out TanStack Router's `activeProps`, which concatenates; `docs-sidebar.tsx` computes the active link from the pathname instead.

A Base UI primitive's `className` and `style` callbacks are the merge point for its state, and they run during SSR, which is what keeps prerendered HTML styled. `stateStyles` returns both from one list of styles, so spread the pair:

```tsx
import { stateStyles } from "@ui/lib/state-styles"

;<TabsPrimitive.Tab
  {...stateStyles((state) => [styles.trigger, state.active && styles.triggerActive, xstyle], {
    className,
    style,
    hook: "carbon-icons",
  })}
/>
```

A callback that returns only `.className` drops the `style` half of `stylex.props()`, which is where every dynamic style in the merge keeps its inline variable. The helper owns the `style` prop, so a part that takes one omits Base UI's `style` from its prop type and re-declares it as `style?: CSSProperties`: the component takes real inline CSS, not a second callback. Base UI merges what the helper returns with the geometry it writes inline.

Variants are plain style maps, exported so a consumer can put them on any element:

```tsx
const variants = stylex.create({ default: {…}, outline: {…} })
const sizes = stylex.create({ sm: {…}, md: {…} })
export const buttonStyles = { base: styles.base, variants, sizes }
```

## Layout goes through Stack

An element whose styling is only flex direction, gap, padding and alignment is a `Stack`, `HStack` or `VStack` from `@ui/base/stack`, with `gap` and `padding` on the closed `SpacingStep` scale. Write a bespoke `create()` block when the element has styling beyond layout. Containers own padding and children have zero margins; sibling spacing is the parent's `gap`. When a design seems to need an off-scale gap, the design is wrong more often than the scale.

## The plain-CSS zone

Hand-written CSS lives in three files:

- `packages/ui/interop.css`: `@property` registrations and the scroll-fade masks, `no-scrollbar`, drawer gesture rules, the `[data-variant][aria-haspopup][aria-expanded="true"]` open-menu background, the `:where(.carbon-icons) svg` icon sizing.
- `packages/ui/mdx.css`: highlighted code spans, `.mdx-steps` counters, file-tree keyframes, image-zoom overlay rules.
- `apps/web/src/styles/globals.css`: `.no-transitions`, `::selection`, `@font-face`, `.typeset-docs`, the TOC `[data-active]` rule.

A rule goes there when it needs `@property`, a descendant combinator, or targets DOM the component doesn't render (highlighted code spans, a consumer's `<svg>` inside a button). Drawer gesture rules are the documented exception. A popup's enter and exit are conditional styles from the Base UI part's `transitionStatus` callback state, merged through `stateStyles`; positioned popups also read `side`. Panels and indicators use the same callback mechanism. The component owns both the transition and its end states. Prefer a transition to keyframes, so a popup reopened mid-exit reverses instead of restarting.

Select on facts the element already carries before inventing a hook: `data-slot`, `data-variant`, `data-open`, `aria-expanded`. A hook class is the fallback for when no fact exists, which is why `carbon-icons` is a class. Wrap selectors in `:where()` and feed them a custom property the component sets through StyleX:

```css
/* interop.css */
:where(.carbon-icons) svg {
  width: var(--carbon-icon-size, 1rem);
  height: var(--carbon-icon-size, 1rem);
}
```

```tsx
base: { "--carbon-icon-size": space.s4 },
xs:   { "--carbon-icon-size": space.s3 },
```

Skip the `:where()` only when the rule has to win. The open-menu background is `[data-variant="ghost"][aria-haspopup][aria-expanded="true"]` at specificity 0,3,0 so it outranks the variant's own atomic class.

## Review checklist

Before finishing any StyleX change, check every `create()` block and every element that spreads `stylex.props()` for:

1. A hardcoded radius, easing or spacing value off the scale, or a shared colour written inline instead of read from `color`.
2. A pseudo-class or media query at the top level of a namespace instead of nested in the value.
3. A multi-value shorthand.
4. Dark-mode logic anywhere except a `light-dark()` value (in `tokens.stylex.ts` or a component's colour constant) or the two documented non-color dual rules.
5. Pure-layout blocks that should be a Stack primitive.
6. A dynamic style (arrow function) carrying a design value.
7. `className` used for anything besides the documented plain-CSS hooks and consumer passthrough.
8. Two `stylex.props()` results concatenated into one `className`.
9. A `fontSize` from the scale without its matching `lineHeight`.
10. A `className` attribute beside a `stylex.props` spread instead of merged from the named result.
11. A `style` attribute beside a `stylex.props` spread without `...sx.style` in it.
12. A Base UI state callback returning only `.className`, or a part whose callback silently overwrote a consumer's `style`.
13. A focus ring (a row's included), invalid ring, disabled dim or popup surface written out instead of merged from `states`.
14. A duration or `zIndex` literal where `duration` or `layer` already has the role.
