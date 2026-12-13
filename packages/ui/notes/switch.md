# Switch

- The thumb stays in flow and moves on `inset-inline-start`, not `translateX`. A transform has no logical form, so it would move the wrong way in a right-to-left document. Staying in flow also lets the track's `align-items` centre the thumb without a `translateY(-50%)`.
- The checked offset `calc(100% - var(--arene-switch-thumb))` resolves against the track's content box, which is the travel plus the thumb, so one rule covers every size.
- The 1px border is the inset that holds the thumb off the track's edge. That makes the default track the thumb plus 2px, `1.125rem`, which is off the spacing scale. Unchecked, the border is transparent and the track is a single fill; checked, it takes the fill's colour. A `choiceEdge` ring on the unchecked track was tried for 3:1 against the page and dropped: next to borderless fields and buttons it read as a dark outline. The thumb, with its shadow and travel, carries the state. Hover darkens the fill rather than an edge for the same reason.
- The track has no groove like the slider's. An inset shadow is drawn inside the border, so the border's strip of fill stays unshaded and reads as a pale rim.
- shadcn hides the switch's own ring inside a choice card with a `:has()` selector, which is off the browser floor. `FieldLabel` paints the card's ring from React state, so a keyboard-focused card shows both rings.
