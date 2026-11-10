# Carousel

- Slides are spaced by a negative start margin on the track and a start padding on each slide, both read from `--carbon-carousel-gap`, not by `gap`. Embla measures slide boxes to place its snap points, and padding keeps each gap inside a slide, so the first slide still lines up with the viewport's edge.
- Reduced motion is handled in script, not CSS. Embla animates scrolling itself, so there is no transition to set to `0s`. The buttons and arrow keys pass `jump` to `scrollPrev` and `scrollNext` when `prefers-reduced-motion` matches.
- The arrows choose an up or down caret for a vertical carousel, rather than rotating the button the way shadcn does, so the icon and the press feedback stay upright.
- The previous and next buttons are rendered disabled until Embla has measured, so the prerendered HTML never offers a button that does nothing before hydration.
- The viewport has to clip with `overflow: hidden`, which would cut off a card's hairline ring and shadow at its edges. It is padded by `min(4px, gap)` and pulled back by the same negative margin, so the clip falls outside the slides' surfaces while the carousel keeps its box. Capping it at the gap keeps a neighbouring slide from showing in the padding. Embla measures snaps from the track, so the padding does not move them; the slides still line up with the carousel's edges after scrolling.
