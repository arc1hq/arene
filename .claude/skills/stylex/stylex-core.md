# StyleX core reference

Project-independent facts about StyleX, verified against the 0.19 docs and compiler. Copy this file into any StyleX project unchanged; project conventions belong in the `SKILL.md` beside it.

## Mental model

StyleX is a compiler. Every `stylex.create()` call is erased at build time and replaced with class names; the plugin writes one atomic stylesheet for the whole app, one rule per unique property and value pair. Identical declarations across components are free. Distinct values are what cost: `gap: 8`, `gap: "0.5rem"` and `gap: 10` are three rules that live forever.

Merging happens in JavaScript. From the docs: "the last style applied always wins. The order in which the styles are defined does not affect the resulting styles, only the order in which they are applied to the HTML element." The compiler guarantees this by sorting rules into priority buckets (shorthands lowest, longhands above them, pseudo-classes and at-rules on top), which is also why `marginTop` beats `margin` whatever the argument order. That behaviour is `styleResolution: "property-specificity"`, the default.

Encapsulation is the other founding rule: "All styles on an element should be caused by class names on that element itself." There are no descendant selectors, no `:has()`, no `[&>svg]`. Inherited properties like `color` are the only styling at a distance StyleX allows.

## Authoring rules

```tsx
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  card: { display: "flex", padding: 16, borderRadius: 8 },
  active: { borderColor: "blue" },
})

<div {...stylex.props(styles.card, isActive && styles.active, propsFromCaller)} />
```

- Inside `create()`, only literals and imports from `.stylex.ts` files may appear. A constant from an ordinary module, a function call, or an object spread fails the build.
- Bare numbers are pixels.
- `null` unsets a property an earlier style set and emits no CSS.
- Write longhands. Single-value shorthands (`padding: 16`, `gap`) are fine. Multi-value shorthands (`margin: "0 auto"`, `border: "1px solid"`) compile badly; split them into `marginInline: "auto"`, `borderWidth: 1` plus `borderStyle: "solid"`.
- `stylex.props()` ignores `null`, `undefined` and `false`, so `cond && styles.x` and ternaries are the conditional form. Arrays are accepted and flattened.
- The `sx` JSX prop (0.18, on by default for lowercase host elements) compiles to the same spread. Pick one form per project; mixing them reads as two APIs.

### Conditions nest inside the value

Pseudo-classes and at-rules are keys inside a property, beside a required `default`:

```tsx
button: {
  backgroundColor: { default: "lightblue", ":hover": "blue" },
  width: { default: 800, "@media (max-width: 800px)": "100%" },
  transitionDuration: { default: "300ms", "@media (prefers-reduced-motion: reduce)": "0s" },
},
```

`default: null` means "nothing unless the condition holds". `null` on a non-default key is invalid. Conditions nest more than one level (`":hover": { default: null, "@media (hover: hover)": … }`). `@supports` and `@container` work the same way.

Pseudo-elements are the exception. `"::placeholder": { color: "#999" }` is a top-level key in the namespace with its own object. Prefer a real element over `::before` and `::after` where you can.

### Ancestor and sibling state

`stylex.when.ancestor(selector, marker)` replaces `group-hover`. The observed element carries a marker; the styled element reads it as a computed key:

```tsx
// markers.stylex.ts
export const group = stylex.defineMarker()

// component
<div {...stylex.props(styles.root, group)}>
  <button {...stylex.props(styles.child)} />
</div>

child: { opacity: { default: 0, [stylex.when.ancestor(":hover", group)]: 1 } },
```

Also `when.descendant`, `when.siblingBefore`, `when.siblingAfter`, `when.anySibling`. The selector argument accepts pseudo-classes and, since 0.18, attribute selectors like `'[data-state="open"]'`. `when.*` conditions rank below regular pseudo-classes and media queries when they conflict. `stylex.defaultMarker()` needs no file, but every default marker on the page is the same marker, so two nested groups answer for each other. Named markers avoid that.

When React already knows the state (open, active, selected, `aria-invalid` from props), pass a conditional style. `when.*` is for state only CSS can see, like hover.

### Variables and constants

```tsx
// tokens.stylex.ts
export const color = stylex.defineVars({
  bg: "light-dark(white, black)",
  // Zero-arg functions may reference sibling keys (0.18+).
  bgMuted: (): string => `color-mix(in oklab, ${color.bg} 90%, transparent)`,
})
export const space = stylex.defineConsts({ s4: "1rem" })
```

- `defineVars`, `defineConsts` and `defineMarker` compile only in a `.stylex.ts` (or `.stylex.js`) file, as named exports. No default export, no nesting inside another object.
- `defineVars` becomes hashed custom properties on `:root`. `defineConsts` is inlined at compile time and leaves no variable behind; use it for media-query strings, durations, easings and scales.
- A `defineVars` key that starts with `--` keeps its literal name. This is the sanctioned way to let hand-written CSS read a compiled token.
- `light-dark()` in a `defineVars` value is the docs' recommended dark mode: "we suggest using the light-dark() CSS function instead which will simplify the code and remove the need to define themes." Switch it with `color-scheme`. It is color-only.
- `stylex.createTheme(vars, overrides)` returns a style that rethemes a subtree; spread it with `props()`. Themes for the same group replace each other rather than merge. `createTheme(vars, {})` is the documented reset.
- `stylex.types.color(...)` and friends wrap a `defineVars` value in an `@property` registration, which is what makes a variable animatable.

### Keyframes, dynamic values, and the rest

```tsx
const fadeIn = stylex.keyframes({ from: { opacity: 0 }, to: { opacity: 1 } })
// animationName: fadeIn, in the same file. To share across files, store the
// name in a defineVars group.

// A runtime value is an arrow function. Arguments are plain identifiers, the
// body is an object literal. It compiles to a CSS variable set inline, so it
// works inside pseudo-classes and media queries too.
bar: (width: number) => ({ width }),
```

`stylex.firstThatWorks("sticky", "-webkit-sticky", "fixed")` emits fallbacks in order. `positionTry` and `viewTransitionClass` exist and follow the same same-file rule as `keyframes`. `stylex.include` was removed years ago; ignore posts that mention it.

## Global CSS and layers

StyleX ships no reset and no global styles, by design. The maintainers' position (facebook/stylex discussion #324): "Use a CSS file for this. StyleX is encapsulated component styles only." Every StyleX project writes a reset in a plain `.css` file, imported once from the app entry. The official Next.js install page ships one:

```css
@layer resets {
  * { box-sizing: border-box; padding: 0; margin: 0; }
}
@stylex;
```

With `useCSSLayers` on, StyleX puts every atomic rule in `@layer priority1, priority2, …`. A layered rule always loses to an unlayered one, so an unlayered `* { margin: 0 }` beats every StyleX margin (facebook/stylex issue #753). Put the reset in a named layer and declare it first:

```ts
stylex({ useCSSLayers: { before: ["my-reset-layer"] } })   // 0.18+
```

Hand-written CSS that has to coexist with atomic classes on the same element (rules for DOM you don't render, `@property` registrations, exit animations keyed on an attribute) stays unlayered and wraps its selectors in `:where()`, so it carries zero specificity and any StyleX class on the element still wins.

## The merge footguns

The docs' anti-pattern: "Do not apply `style` or `className` props on an element with a `stylex.props()` spread." Both are silent.

`stylex.props()` returns `{ className, style }`. A `className` or `style` attribute written after the spread replaces the spread's own, and both attributes stay visible in the code, so review does not catch it. `style` only carries something when a dynamic style is in the merge, which makes that half of the bug rarer and harder to reproduce. Name the result and merge both:

```tsx
const sx = stylex.props(styles.root, xstyle)
<div {...sx} className={clsx(sx.className, className)} style={{ ...sx.style, ...style }} />
```

Two `stylex.props()` results concatenated into one class attribute leave conflicts to stylesheet order. Merge in one call: `stylex.props(base, active && styles.active)`.

A framework that hands a component its state through a `className={(state) => …}` callback has the same footgun one level in: the callback returns a class, so a `stylex.props()` call inside it loses its `style`. Return both, from a helper that takes one list of styles and produces both callbacks.

## Versions

Packages publish in lockstep: `@stylexjs/stylex` (runtime), `@stylexjs/unplugin` (Vite, Rollup, webpack, Rspack, esbuild), `@stylexjs/babel-plugin`, `@stylexjs/postcss-plugin` (Next.js), `@stylexjs/eslint-plugin`, `@stylexjs/atoms` (0.19). Changes worth knowing when reading older material: `when.*` and `defaultMarker` arrived in 0.16, `defineMarker` in 0.17, self-referencing `defineVars`, the `sx` prop, attribute selectors in `when.*` and the object form of `useCSSLayers` in 0.18. Docs and LLM-friendly dumps: https://stylexjs.com/docs/llm-resources.
