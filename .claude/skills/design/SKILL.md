---
name: design
description: How to write UI in carbon, an opinionated React design system built on Base UI and StyleX. Use when building or changing a component in packages/ui, a page or shell part in apps/web, a demo, or a docs page, and when reviewing UI for fit with carbon's taste. Covers the visual values, component anatomy, motion, the no-comments rule, and the docs page shape.
---

# Writing UI in carbon

carbon is an opinionated, monochrome design system on Base UI and StyleX, distributed by copy and paste from its own docs. The docs site is the product's only consumer, so every component is written to be pasted into a stranger's project and read there.

Styling mechanics live in the `stylex` skill; read it before writing any `stylex.create` block. Architecture, exports and MDX plumbing live in `CLAUDE.md`; the reasoning behind one component lives in `packages/ui/notes/<name>.md`, read before editing it. This skill is the layer above both: what carbon looks like, how a component is shaped, and how it is documented.

Three kinds of statement below, marked by section. Invariants have a mechanical reason and breaking one breaks something. Defaults are where to start; leave one when the design asks for it, and say why in the component note. Descriptions are what the system looks like today, there to be matched by eye, not obeyed.

## Invariants

- A value two components share, or one a theme overrides with `createTheme`, is a token in `tokens.stylex.ts`. A colour only one component uses is a module `const` at the top of that component, `light-dark()` pair included. A translucent step is `color-mix(in oklab, ${color.x} N%, transparent)` where it is used, never its own token. Delete a token when its last reader goes.
- `fontSize` travels with `lineHeight` (`text.sm` with `leading.sm`). A size alone inherits the ancestor's leading and the scale loosens.
- A value that differs by theme is a `light-dark()` pair, in the token module or in the component's own colour constant. Components carry no other dark-mode logic.
- `xstyle` is merged last in `stylex.props()`. `className` is merged last in `clsx()` from the named result. `style`, when taken, is `{ ...sx.style, ...style }`. Spread `sx` before `...props` so a caller's attributes win.
- Every rendered root carries `data-slot`, kebab-cased, subparts included. Props that change appearance are mirrored as `data-variant`, `data-size`, `data-orientation`. Attributes are the surface consumers and hand CSS select on. State attributes come from `useRender`’s `state`; anatomy attributes are written by hand.
- Anything that moves for longer than a color fade carries `"@media (prefers-reduced-motion: reduce)": "0s"`.
- Focus is `:focus-visible` only, and a focused control shows a ring.
- Variants are string unions derived from a style map's keys, and the public map is exported (`buttonStyles`). There is no `cva` and no `cn`.
- Layout that is only direction, gap, padding and alignment goes through `Stack`, `HStack`, `VStack` on the closed `SpacingStep` scale.

## Defaults

Start here. Leave a value when the design wants something else, and write the reason beside it.

| Concern      | Default                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Palette      | Neutral oklch. `foreground` carries emphasis; `primary` is near-black and used for links and the TOC rail. Hue appears in callouts and `destructive`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Borders      | Only on a control that carries `states.focusRing`: `borderWidth: 1`, `borderStyle: "solid"`, the resting colour as `--carbon-border-color`. A surface (card, popup, panel) has no border; its edge is the hairline ring inside its shadow, so it doesn't eat a pixel of the inset. A translucent fill needs `backgroundClip: "padding-box"`.                                                                                                                                                                                                                                                                                                                                    |
| Radius       | Controls `radius.lg`, `radius.md` at xs and sm. Cards, dialogs, toasts and trays `radius.xl`; menus and listboxes `radius.lg`. A nested corner is the outer radius less the inset between the two edges, written as `calc()` from a variable the container sets (`--carbon-popup-radius`, `--carbon-command-radius`, `--carbon-button-radius`), never a fixed step down.                                                                                                                                                                                                                                                                                                        |
| Shadow       | `shadow.raised` for a panel raised out of a tray and for cards; `shadow.popup` for anything floating, `popupLifted` for what floats over a float or the whole page; `shadow.button*` for keys; `shadow.thumb` for thumbs; `shadow.field` for text fields; `shadow.groove` for tracks. `shadow.xs` survives only on the alert, kept flat on purpose: never reach for it. **A shadow has to do a job**: say something floats, say something can be dragged or pressed, or separate a panel from its tray. Anything else is flat with a hairline; when in doubt, leave it out. A new level is a new token.                                                                         |
| Surfaces     | Lit from above, monochrome. A **tray** (`color.tray`) holds a **raised panel** (`shadow.raised`): code blocks, previews, dialog and card footers. A **key** (`states.key` + `keySurface`, `keyChecked` when on) is a button-like control the user presses: the radio, the tabs pill, a pressed item in a well. Small and decorative parts stay flat with a hairline: checkbox, keycap, icon tile, steps counter, avatar fallback, resize grip; a pressed toggle off a well is a flat fill. A **field** (`states.fieldSurface`) is anything you type into; it focuses by darkening its hairline and adding a faint 3px halo, never the button's ring. A palette's search sits flush under a hairline, with no field frame. A **well** (`states.well`) holds keys. Highlighted rows are `states.itemHighlight`; popups are `states.popupSurface`. |
| Type         | `text.sm` + `leading.sm` for controls and body. Labels `fontWeight: 500`. Metadata `text.xs` in `font.mono`. Page titles `text.xl2`, weight 600, `tracking.tight`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Density      | Control heights on the scale: xs `s6`, sm `s7`, default `s8`, lg `s9`. Icon buttons square at the same steps.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Icons        | Sized by `--carbon-icon-size` from the control's size style (`space.s4` default), with the `carbon-icons` hook class on the control.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Hover        | One token step: text to `foreground`, rows to `states.itemHighlight`'s fill, buttons to their `*HoverBg` pair.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Focus ring   | `states.focusRing`: the border goes to `color.ring` and `shadow.ring` sits outside it. Non-button surfaces: 2px solid `color.ring`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Disabled     | `states.disabled`: `opacity: 0.5` and `pointerEvents: "none"`, no color change.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Motion       | `duration.color` for color changes on an enumerated `transitionProperty`. `duration.move` for glyph swaps. `duration.panel` and `ease.spring` for geometry that shows which state is active. The `duration` group is named by role, so pick the role; a number that matches none stays a literal. Motion explains a state change; the landing-page mark is the precedent for going further when the page is about the mark.                                                                                                                                                                                                                                      |
| Surface area | A variant union, `xstyle`, `className`, plus whatever the component genuinely needs. A boolean prop for a binary, non-visual switch. When a fourth visual axis appears, ask whether it is a new component.                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

## Anatomy of a component

```tsx
"use client" // only when there is state, context, or a Base UI interactive primitive

import { Button as ButtonPrimitive } from "@base-ui/react/button"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { color, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({ base: {/* structure */} })
const variants = stylex.create({ default: {}, outline: {} }) // one block per axis
const sizes = stylex.create({ sm: {}, default: {} })

const buttonStyles = { base: styles.base, variants, sizes }

type ButtonVariant = keyof typeof variants

type ButtonProps = Omit<ButtonPrimitive.Props, "className"> & {
  variant?: ButtonVariant
  size?: keyof typeof sizes
  xstyle?: StyleXStyles
  className?: string
}

function Button({
  variant = "default",
  size = "default",
  xstyle,
  className,
  ...props
}: ButtonProps) {
  const sx = stylex.props(styles.base, variants[variant], sizes[size], xstyle)
  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      data-size={size}
      {...sx}
      {...props}
      className={clsx("carbon-icons", sx.className, className)}
    />
  )
}

export { Button, buttonStyles, type ButtonVariant }
```

- One file per component in `packages/ui/src/base/`, hand-written. Named exports in one statement at the bottom, types inline.
- Import order: React, the Base UI primitive, `stylex`, `StyleXStyles`, `clsx`, lucide, blank line, tokens.
- Base UI state arrives through the part's `className` and `style` callbacks, spread from `stateStyles`, and through `render`. They run during SSR, which keeps prerendered HTML styled. State the component already knows (open, active, `aria-invalid`) is a conditional style.
- Orientation and variant live on ancestors, and StyleX has no ancestor selectors, so the owning component publishes them through context and children read them with `use()`.
- Polymorphism uses `render`: Base UI wrappers inherit it, and host parts use `useRender`, including `Stack`. Pass refs to `useRender` so composition merges them; there is no `forwardRef`.
- Escape hatches are named for what they reach: `xstyle`, `className`, `viewportProps` for an inner scroller, `rmiz` for a wrapped third-party library.
- Use the typed variant and size maps directly; defaults come from the destructured props.

## Comments

Source files carry no comments. Name things so the code reads on its own. A reason a reader could not derive from the code, such as an off-default value, a merge order or a rejected selector, goes in `packages/ui/notes/<name>.md`. The only comments allowed are tool directives: `oxlint-disable` lines, `@ts-expect-error`, `/// <reference>`.

## Descriptions

How it looks today. Match by eye; none of this is a rule.

The landing page is one centred column with no header, no hero and no call to action: a 10rem mark that wakes up, one sentence, two lowercase links (docs, github). The sentence is a fact (what carbon is built on), not a pitch. Emphasis comes from weight and contrast, never hue. Underlines are muted at rest and full-contrast on hover.

The docs shell is two variables, `--header-height` and `--sidebar-width`, read by the header, rail and content offset so nothing is measured in JS. The rail's edge runs unbroken from the top of the page: the header's brand block sits on the rail's column and carries the same border, so the header's bottom rule meets it in a clean T. The rail lists pages under small muted group labels with nothing to fold; components are grouped by kind, not listed A to Z. The article column narrows when the TOC is hidden so text never stretches across an empty rail.

Motion in the components is short and explanatory: the tabs pill slides and the label cross-fades under it, the copy button swaps glyphs, chevrons rotate, the theme toggle turns one mode's glyph out as the next turns in. Nothing bounces.

## Docs page

The page shape, the demo rules and the voice are the `docs` skill. Two things it leans on from here: a demo is laid out with `HStack`/`VStack` and shows every value of an enumerated prop, and a design reason lives in the component note rather than on the page.

## Done means

1. The `stylex` skill's review checklist passes on every `create()` block.
2. `pnpm lint`, `pnpm check-types`, `pnpm fmt` are clean.
3. Both schemes checked by eye, plus keyboard focus and `prefers-reduced-motion` when anything moves.
4. No comments in source. Every off-default value has its reason in the component note.
5. The docs page exists or is updated, including the `npm install` fence when a dependency was added.
6. Client-side navigation still works from a statically served `dist/client` when a route changed.
