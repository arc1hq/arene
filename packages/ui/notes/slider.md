# Slider

Decisions behind `src/base/slider.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

`src/base/slider.tsx` is Base UI's `Slider` with shadcn's anatomy: one exported
`Slider` that renders control, track, indicator and thumbs itself. Base UI does
the positioning, so most of what the file decides is what _not_ to style.

- `thumbAlignment="edge"` is set before `...props`. Base UI then measures the
  control and thumb and writes each thumb's offset and the indicator's start
  and size as inline styles, and it positions both before hydration with a
  prehydration script inside the last thumb. The indicator also gets `inherit`
  on its cross axis inline, which is why `styles.range` is only a fill and has
  no orientation variant
- Thumb count comes from the length of `value` or `defaultValue`, and a bare
  `<Slider />` renders one thumb at `min`. shadcn falls back to `[min, max]`,
  two thumbs over Base UI's single default value. Each thumb gets `index`
  passed in, which Base UI needs to prerender a range slider in place
- The focus ring is `states.ring`, the shared halo with no pseudo-class on it,
  switched by React state. Focus lands on the `<input type="range">` Base UI
  nests inside the thumb, so the thumb never matches `:focus-visible`;
  Base UI's own demo uses `:has(:focus-visible)`, which is off the browser
  floor, and its `data-focused` only appears inside a Base UI `Field`. The
  thumb's `onFocus` (placed on the div, so it sees the input's focus bubble)
  asks the target whether it matches `:focus-visible`, as `FieldLabel` does.
  One extra listener: when a pointer-focused thumb is nudged with the
  keyboard, Base UI blurs and refocuses the input with `focusVisible: true`
  and stops those events propagating, so `onKeyDown` sets the state too
- The same ring shows while `state.dragging && state.activeThumbIndex ===
index`. Base UI's source notes that `:active` never fires for a press on the
  track, and the drag is what should light the thumb. The hover halo is that
  same `shadow.ring` under a condition of the thumb's own, gated on
  `@media (hover: hover)`, not a second ring
- Inside a field, `FieldLabel` associates with the thumb inputs automatically. Outside a field use `aria-labelledby` on the root, which Base UI copies to each thumb; `id` alone lands on the non-labelable root.
- `sliderThumbBg` in `slider.tsx` (`light-dark(background, foreground)`) keeps the thumb
  white in both schemes, as shadcn's `bg-white` does. The thumb sits at the
  tip of the primary fill, which is near-white in dark mode
- shadcn's RTL section is dropped; carbon has no direction story yet
