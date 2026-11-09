# Spinner

Decisions behind `src/base/spinner.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

`src/base/spinner.tsx` is a `Loader2` that turns, and the smallest component
in the set: one style block, no primitive, no variant axis.

- It has no `size` prop. `width` and `height` read
  `var(--carbon-icon-size, 1rem)`, the property every control publishes for
  its glyphs, so a spinner dropped into a `sm` button or a badge shrinks with
  the icons beside it. A `size` prop would write a length over that and pin
  the spinner to one of them. A standalone one is sized through `xstyle`, as
  the skeleton is, and the `var()` fallback is the control default
- That is a different route to the same size as `interop.css`'s
  `:where(.carbon-icons) svg` rule, which the spinner cannot use: a zero
  specificity rule loses to the atomic class an `xstyle` width would land, so
  the component reads the variable itself
- The rotation keeps running under `prefers-reduced-motion`, like the
  skeleton's pulse and the indeterminate progress bar's sweep: the movement is
  the whole message and a stopped spinner reads as a stalled one
- `role="status"` and `aria-label="Loading"` are set before `...props`, so a
  consumer overrides either. The demos pass `aria-hidden` wherever the label
  beside the spinner already says it. The `role` carries an
  `oxlint-disable-next-line jsx-a11y/prefer-tag-over-role`: the rule wants an
  `output` element, which an `svg` cannot be
- `toast.tsx` renders it for the `loading` type, and the button and badge
  pages' loading demos use it instead of the keyframes each had rolled itself
