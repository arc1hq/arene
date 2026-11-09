# Switch

Decisions behind `src/base/switch.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

`src/base/switch.tsx` is Base UI's `Switch` on the checkbox's state machinery.
The part that moves is the only thing it does differently.

- The thumb is in flow and relatively positioned, and travels on
  `inset-inline-start` rather than a `translateX`. A transform has no
  writing-direction form and the thumb has to move toward the inline end in a
  right-to-left document; the sheet keeps its positioning physical for the
  mirror-image reason. Staying in flow is also what lets the track's
  `align-items` centre it, so there is no `translateY(-50%)` to keep in step
- The checked offset is `calc(100% - var(--carbon-switch-thumb))`. That
  percentage resolves against the track's content box, which is exactly the
  travel plus the thumb, so one rule covers every size — shadcn writes one
  `translate-x` per size instead
- `--carbon-switch-thumb` is all a size sets beyond the track's own width and
  height. It is the thumb's width, its height and the distance it moves, so a
  consumer resizes a switch by overriding one property rather than adding a size
- The 1px border is the inset that holds the thumb off the track's edge, not
  decoration. It is transparent, which is `states.focusRing`'s resting default,
  so the file names no border colour at all: the fill runs under the border and
  `:focus-visible` colours it instead of drawing a second frame. The track is
  therefore the thumb plus 2px, which is `1.125rem` at the default size — off
  the spacing scale, and replacing shadcn's `18.4px`
- A control's resting border colour reaches `states.focusRing` through
  `--carbon-border-color`, and the switch sets it nowhere, so the ring's resting
  entry falls back to `transparent`. A later style replaces a property with all
  of its conditions, so a flat `borderColor` on the track would take the ring's
  `:focus-visible` entry with it; the variable is what keeps the two separable
- Three colours sit at the top of `switch.tsx`. `switchTrackBg` is the off state's fill;
  `switchThumbBg` and `switchThumbCheckedBg` are the thumb at each end of the
  travel. Light mode keeps the page's own white on both, dark mode has to invert
  on the checked side, where the track is near-white itself
- The switch carries the button ladder's light. The track has no groove, unlike the slider's: an inset shadow is drawn inside the transparent border that holds the thumb off the edge, so the border's own strip of fill stays unshaded and reads as a pale rim. Checked, the track takes the primary's fill and static sheen. The thumb is the secondary key: a face that darkens toward the bottom, a hairline and a short drop (`shadow.thumb`, shared with the slider). It travels on `duration.move` and `ease.spring` instead of the colour fade it started on, because it is a glyph that moves
- shadcn drops the control's own ring inside a choice card with
  `group-has-[:focus-visible]/field-label:ring-0`. That is `:has()`, off the
  browser floor, and `FieldLabel` already paints its ring from React state, so a
  keyboard-focused card shows both, as it does for the checkbox and the radio
- The shadcn RTL section is dropped, as elsewhere; the page states the thumb's
  travel is logical and leaves it there
