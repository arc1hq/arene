---
name: design
description: How to write UI in arene, an opinionated React design system built on Base UI and StyleX. Use when building or changing a component in packages/ui, a page or shell part in apps/web, a demo, or a docs page, when writing stylex.create styles or tokens, and when reviewing UI or StyleX code. Covers the invariants, the visual defaults, component anatomy and the review checklist.
---

# Writing UI in arene

Architecture, styling mechanics and MDX plumbing are in `AGENTS.md`. What one component's code cannot say is in `packages/ui/notes/<name>.md` when it has one; read it before editing that component. This skill covers what arene looks like and how a component is shaped. The reasoning behind the visual defaults is in the `arene-design-language` skill.

Invariants have a mechanical reason, and breaking one breaks something. Defaults are where to start: leave one when the design asks for it, and write the reason in the component note unless the code already shows it.

## Invariants

- A value two components share, or one a theme overrides with `createTheme`, is a token in `tokens.stylex.ts`. A colour only one component uses is a module `const` at the top of that component, `light-dark()` pair included. A translucent step is `color-mix(in oklab, ${color.x} N%, transparent)` where it is used, never its own token. The status roles are the exception: each hue (`info`, `success`, `warning`, `tip`, `destructive`) has `<hue>Bg`, `<hue>HoverBg` and `<hue>Border` tokens, and `status` in `states.ts` combines them with `<hue>Ink`. They are a public set that consumers retheme per hue, and the contrast test checks each ink against its own tints, so the tints need names. Delete a token when its last reader goes.
- A measurement that belongs to one component may be a literal in its block. A radius, easing, spacing, duration or `zIndex` that has a scale or a role uses the scale.
- Use exported style maps through `xstyle` when composition only adds styling, rather than nesting typography or layout components through `render`.
- A shared style replaces a whole entry or carries shared behaviour that must stay in one place. Mixed entries keep their own display, typography, colour and width declarations with tokens.
- `fontSize` travels with `lineHeight` (`text.sm` with `leading.sm`, `text.compact` with `leading.compact`).
- A value that differs by theme is a `light-dark()` pair. Components carry no other dark-mode logic. The two non-colour exceptions (theme-icon transforms in `globals.css`, highlighter `font-style`/`font-weight` in `mdx.css`) use a `.dark` rule plus a `@media (prefers-color-scheme: dark) { :root:not(.light) … }` twin; a third copies that shape.
- `xstyle` is merged last in `stylex.props()`. `className` is merged last in `clsx()` from the named result. `style`, when taken, is `{ ...sx.style, ...style }`. Spread `sx` before `...props` so a caller's attributes win.
- Every rendered root carries `data-slot`, kebab-cased, exported subparts included; internal elements carry no slot. Props that change appearance are mirrored as `data-variant`, `data-size`, `data-orientation`. State attributes come from `useRender`'s `state`.
- Anything that moves for longer than a colour fade carries `"@media (prefers-reduced-motion: reduce)": "0s"`.
- Focus is `:focus-visible` only (`:focus` for nothing), and a focused control shows a ring from `states`. Every shared ring carries a transparent 2px outline under its own condition so forced colours paint it; a part that shows state only by a fill gets a rule in the `forced-colors` block of `interop.css`.
- Disabled and invalid come from Base UI state: `state.disabled && states.disabled` (or `states.disabledFocusable` when the part stays focusable), and `isInvalid()` from `@ui/lib/field-state`. A `:disabled` rule misses `focusableWhenDisabled` parts, and `aria-invalid="false"` is a truthy string.
- An accessible name a consumer might translate is a `labels` prop: an exported `XLabels` type and `defaultXLabels` const, merged as `{ ...defaultXLabels, ...labels }`.
- Text tokens reach 4.5:1 and focus or control edges 3:1 on their surfaces, in both schemes. `apps/web/tests/contrast.test.ts` asserts the pairs from `tokens.stylex.ts`; add a pair when you add a token that carries text or an edge.
- Variants are string unions derived from a style map's keys, and the public map is exported (`buttonStyles`). There is no `cva` and no `cn`.
- Layout that is only direction, gap, padding and alignment is a `Stack`, `HStack` or `VStack` on the closed `SpacingStep` scale. Use `Grid` for equal or auto-fit columns and `Container` for a padded, centred content column. Containers own padding, children have no margins. The shared maps live in `src/lib/spacing.ts` so the registry adds them with the component; theme imports are skipped.
- `Text` inherits unset size, tone and weight. `Heading` takes its default size from `level`, `size` overrides it without changing the element, and it inherits color. Use them when the whole entry is typography.
- Repeated content widths use the `width` constants in `tokens.stylex.ts`. The `widths` styles in `src/theme/widths.ts` pair each cap with full width for whole-entry reuse. Mixed entries read `width` directly. One-off widths stay local. Visibility styles in `src/theme/visibility.ts` name both display states because a later StyleX display replaces every condition.
- Plain CSS selects on facts the element already carries (`data-slot`, `data-variant`, `aria-expanded`) before inventing a hook class, and wraps them in `:where()` unless the rule has to win.

## Defaults

| Concern      | Default                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Palette      | Neutral oklch. `foreground` carries emphasis; `primary` is near-black and used for links and the TOC rail. Hue appears in alerts (`info`, `success`, `warning`) and `destructive`. Text in a hue is `<hue>Ink`, never the solid hue, which is for icons and fills and falls short of 4.5:1 as text.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Borders      | Only on a control that carries `states.focusRing`: `borderWidth: 1`, `borderStyle: "solid"`, the resting colour as `--arene-border-color`. A surface (card, popup, panel) has no border; its edge is the hairline ring inside its shadow. A flat part with no shadow is the exception: the alert, whose border is tinted, and the attachment, whose border dashes while idle. A translucent fill needs `backgroundClip: "padding-box"`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Radius       | Controls `radius.lg`, `radius.md` at xs and sm. Cards, dialogs, toasts and trays `radius.xl`; menus and listboxes `radius.lg`. A nested corner is the outer radius less the inset, written as `calc()` from a variable the container sets (`--arene-popup-radius`, `--arene-tray-radius`, `--arene-button-radius`), never a fixed step down.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Shadow       | `shadow.raised` for a panel raised out of a tray and for cards; `shadow.popup` for anything floating, `popupLifted` for what floats over a float or the whole page; `shadow.key` and `shadow.button*` for keys; `shadow.thumb` for thumbs; the inverted tooltip's ringless shadow is a const in `tooltip.tsx`, because nothing else uses it; `shadow.field` for text fields; `shadow.groove` for tracks. **A shadow has to do a job**: say something floats, can be dragged or pressed, or separate a panel from its tray. Otherwise flat with a hairline. A new level is a new token.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Surfaces     | Lit from above, monochrome. Fills come from one ladder, `surfaceContainerLowest` (tray), `surfaceContainerLow` (sidebar, empty state), `surface` (page), `surfaceContainer` (card, panel), `surfaceContainerHigh` (popup), `surfaceContainerHighest` (key, tooltip). Pick the level by role, one step above what holds the part, and never write a neutral surface as a literal. The shared states already pair a level with its shadow: `trayPanel`, `popupSurface`, `key`. `muted` and `secondary` are fills for small parts, not levels. A **tray** (`states.tray`) is a recessed frame, darker than the page in both schemes, that holds one or more **raised panels** (`states.trayPanel`): the command palette, code blocks, previews, tables, file trees. It publishes `--arene-tray-radius` and `--arene-tray-inset`; `states.trayStack` spaces several panels by that same inset, and each panel's corner is the radius minus it. To change either, set the variable on the tray; never write the padding, gap or corner by hand. A tray that floats sets `--arene-tray-panel-bg` to `surfaceContainerHigh`. Add `states.trayPanelRim` when children with their own fill would cover the panel's rim, but not on a scroller, where the overlay would scroll away. Give each part the user works with separately (a field, a list) its own panel, and leave hints, titles and secondary content on the tray. A component preview raises the demo and its code as two panels. Dialog and card footers use `states.trayFooter`. A **key** (`states.key` + `keySurface`) is a button-like control the user presses: the outline button, the tabs pill, a pressed item in a well. A **choice** (`states.choice`, `choiceChecked` when on) is the checkbox and the radio: one flat material whose edge is `choiceEdge`, 3:1, because an unchecked choice is nothing but its edge. Small decorative parts stay flat with a hairline: keycap, icon tile, avatar fallback, resize grip. The steps counter is a flat `muted` disc with no edge. A **field** (`states.fieldSurface`) is anything you type into; it focuses by turning its border `color.ring` and adding a faint 3px halo; the halo alone is under 3:1. A **well** (`states.well`) holds keys; it is translucent black in both schemes, so it sinks below whatever ground holds it. It publishes `--arene-well-radius` and `--arene-well-inset` (`states.well` is `xl`/`s1`, `states.wellSm` is `lg`/`s0_5`), and a key inside merges `states.wellItem`, whose corner is the radius minus the inset. A key the same height as a control outside a well gets the same corner. Highlighted rows are `states.itemHighlight`; popups are `states.popupSurface`. |
| Type         | `text.sm` + `leading.sm` for controls and body. Labels `fontWeight: 500`. Metadata `text.xs` in `mutedForeground`; `font.mono` only for machine text such as code, paths, IDs and command output. Page titles `text.xl2`, weight 600, `tracking.tight`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Density      | Control heights: xs `s6`, sm `s7`, default `s8`, lg `s9`. Icon buttons square at the same steps.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Icons        | Sized by `--arene-icon-size` from the control's size style (`space.s4` default), with the `arene-icons` hook class on the control.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Hover        | One token step: text to `foreground`, rows to `states.itemHighlight`'s fill, buttons to their `*HoverBg` pair.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Disabled     | `states.disabled`: `opacity: 0.5`, `pointerEvents: "none"`, no colour change, driven by Base UI state. `states.disabledFocusable` (opacity and `not-allowed`) for a part that stays focusable.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Motion       | `duration.color` for colour changes on an enumerated `transitionProperty`. `duration.move` for glyph swaps. `duration.panel` and `ease.spring` for geometry that shows which state is active. A popup's enter and exit is a transition on `transitionStatus` state, not keyframes, so a reopen mid-exit reverses. A modal, sheet or drawer leaves in three quarters of its entry time on `ease.exit`: `modalExits` merges `duration.modalExit` or `sheetExit` on `transitionStatus` `"ending"`, and the drawer's `drawerExit` is in `interop.css` because it scales with the swipe. Every other popup leaves on `states.popupExit` (`duration.fadeExit` on `ease.exit`); menus merge it through `menuStyles.contentExit`. Nothing bounces.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Surface area | A variant union, `xstyle`, `className`, plus what the component genuinely needs. A boolean prop for a binary, non-visual switch. When a fourth visual axis appears, ask whether it is a new component.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

## Anatomy of a component

```tsx
"use client" // only when there is state, context, or a Base UI interactive primitive

import { Button as ButtonPrimitive } from "@base-ui/react/button"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { color, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({ base: {/* structure */} })
const variants = stylex.create({ default: {}, outline: {} })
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
      className={clsx("arene-icons", sx.className, className)}
    />
  )
}

export { Button, buttonStyles, type ButtonVariant }
```

- One file per component in `packages/ui/src/base/`. Named exports in one statement at the bottom, types inline.
- Import order: React, the Base UI primitive, `stylex`, `StyleXStyles`, `clsx`, Phosphor, blank line, tokens.
- Base UI state arrives through `stateStyles(…)` spread onto the part, which returns both the `className` and `style` callbacks. A part that takes `style` omits Base UI's and re-declares it as `style?: CSSProperties`.
- Polymorphism uses `render`. Pass refs to `useRender`; there is no `forwardRef`.
- Escape hatches are named for what they reach: `xstyle`, `className`, `viewportProps` for an inner scroller, `rmiz` for a wrapped library.
- Source files carry no comments. The only exceptions are tool directives: `oxlint-disable`, `@ts-expect-error`, `/// <reference>`.

## Review checklist

Check every `create()` block and every element that spreads `stylex.props()` for:

1. A value off the scale, or a shared colour written inline instead of read from `color`.
2. A pseudo-class or media query at the top level of a namespace instead of nested in the value.
3. A multi-value shorthand (`margin: "0 auto"`, `border: "1px solid"`).
4. Dark-mode logic outside a `light-dark()` value or the two documented non-colour rules.
5. A pure-layout block that should be a Stack, Grid or Container.
6. A dynamic style (arrow function) carrying a design value.
7. `className` used for anything besides the plain-CSS hooks (`not-typeset`, `mdx-scrollbar`, `arene-icons`, `scroll-fade-x`, `no-scrollbar`) and consumer passthrough.
8. Two `stylex.props()` results concatenated into one `className`.
9. A `fontSize` without its `lineHeight`, enforced by `arene/font-size-leading` in `scripts/stylex-lint.mjs`.
10. A `className` or `style` attribute beside a `stylex.props` spread instead of merged from the named result.
11. A Base UI state callback returning only `.className`, or one that overwrites a consumer's `style`.
12. A focus ring, invalid ring, disabled dim, row highlight or popup surface written out instead of merged from `states`.
13. Anything that moves without its reduced-motion entry.
14. Text or Heading defaults that reset inherited typography without a reason.
15. A repeated content width outside the `width` token scale, or a visibility style that omits either display state.
16. A shared style that fragments a cohesive entry instead of replacing a whole entry or carrying shared behaviour.
17. A `:disabled` rule or a hand-parsed `aria-invalid` instead of Base UI state and `isInvalid()`.
18. `cursor: pointer` on anything but a link. Controls keep the arrow, which `theme.css` sets by element and role from `--arene-cursor`, so an app can switch them all to the hand. A component never writes `cursor: "default"`.
19. A hard-coded English accessible name with no `labels` override.

## Done means

1. The checklist passes.
2. `pnpm lint`, `pnpm check-types`, `pnpm fmt` are clean.
3. Both schemes checked by eye, plus keyboard focus and reduced motion when anything moves.
4. An off-default value whose reason the code can't show has that reason in the component note.
5. The docs page exists or is updated, including the manual `npm install` fence when a dependency was added. The build fails while that fence disagrees with the source's imports.
6. Client navigation still works from a statically served `dist/client` when a route changed.
