# Slider

- With `thumbAlignment="edge"` Base UI writes the thumb offsets and the indicator's start, size and cross axis (`inherit`) inline, and positions them before hydration with a script in the last thumb. That is why `styles.range` is only a fill with no orientation variant.
- A bare `<Slider />` renders one thumb at `min`; shadcn falls back to `[min, max]`. Each thumb gets its `index`, which Base UI needs to prerender a range slider in place.
- The thumb's ring (`styles.thumbRing`) is switched by React state, not `:focus-visible`. Focus lands on the `<input type="range">` inside the thumb, `:has(:focus-visible)` is off the browser floor, and Base UI's `data-focused` only appears inside a `Field`. The thumb's `onFocus` sees the input's focus bubble and asks it whether it matches `:focus-visible`.
- `onKeyDown` also sets the ring. When a pointer-focused thumb is nudged from the keyboard, Base UI blurs and refocuses the input with `focusVisible: true` and stops that focus event propagating, so `onFocus` never sees it.
- The ring also shows while the thumb is being dragged. Base UI can't use `:active`, which doesn't fire for a press on the track. Hover darkens the thumb's edge one step instead of drawing the ring, so a pointer passing over doesn't look like focus.
- Outside a field, label the slider with `aria-labelledby` on the root, which Base UI copies to each thumb input. Base UI leaves a root `aria-label` on the root's `div`, which names no input, so `Slider` passes it and `getAriaLabel` to every thumb itself. An `id` alone lands on the root, which isn't labelable.
- `thumbBg` keeps the thumb white in both schemes because it sits at the tip of the primary fill, which is near-white in dark mode.
- The thumb has a 1px border as well as `shadow.thumb`'s 0.5px ring, where the switch thumb has only the ring. The switch thumb sits on a filled track that outlines it; the slider thumb is white over a pale groove and a white page, and the ring alone let it disappear.
