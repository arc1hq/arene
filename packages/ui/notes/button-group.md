# Button Group

- Members match `:nth-child(1 of [data-slot])` and `:nth-last-child(1 of [data-slot])`, not `:first-child`/`:last-child`. An open menu trigger gets Base UI's visually hidden focus-guard spans beside it, which squared its corners while the menu was open.
- `ButtonGroupSeparator` overlaps the leading button's trailing border (`-1px` margin, `position: relative` so it paints over the positioned button). Beside it, the separator doubled the outline button's own edge at every seam. It keeps its own tint because painting `keyEdge` twice made the seam darker than the outline in light mode.
- Grouped raised buttons swap the blurred drop for a crisp `0 1px 0`. A sibling's blurred shadow paints over the button before it and leaks a grey line into the seam. Flat variants set neither `--arene-button-highlight` nor `--arene-button-drop`, so they get no shadow.
- In `Button`, the group style merges before `states.invalidRing`, so a grouped invalid button keeps its halo.
