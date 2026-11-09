# Tabs

- The `default` variant has two indicators: the pill, which slides, and a clip layer, a copy of the whole tab row laid over the real one and clipped to the active tab's rect. Animating the clip cross-fades the active label's colour along the pill's edge, which a colour transition on the trigger can't do.
- The clip layer re-renders `children`, so `TabsIndicatorContext` turns each `TabsTrigger` inside it into an inert `span`. The layer takes the row's full style stack, consumer `xstyle` included, so the copy lines up glyph for glyph, then `styles.clip` strips the fill and the well shadow after it. Left in, the list's fill paints grey over the pill inside the clip.
- The clip's right and bottom insets are derived from `--active-tab-left/top/width/height`, not read from `--active-tab-right/bottom`. Base UI measures those two against the list's scroll box while `inset()` resolves against the layer's padding box, so they agree only until the tabs overflow.
- `renderBeforeHydration` on every indicator keeps the active tab drawn in the prerendered HTML.
- Triggers are `height: 100%` of the list's padding box. shadcn's `calc(100% - 1px)` left the pill a pixel high.
- `--tabs-indicator-radius` rounds the pill, the clip and the triggers together. Rounding them separately would desync the clip from the pill and the focus ring from both.
