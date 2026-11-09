# Toggle Group

- Base UI uses array values for both single and multiple selection. There is no shadcn `type` adapter; `multiple` preserves the primitive’s API and arrow-key navigation.
- Spacing defaults to 2, matching the current shadcn page. Zero with the `outline` variant publishes ButtonGroupContext for shared joined corners. Zero with the `default` variant is a segmented control instead: the root is `states.well` with the tabs list's 3px inset, items stay whole, and the pressed one is a key nested in the well's corner. Segments and nonzero spacing publish null so an enclosing button group cannot square their items.
- A segmented group inside a toolbar draws no well of its own: the toolbar already is one, and publishes `onWell` through `ToggleGroupContext` so the group can tell. Its items sit in the toolbar's well at their own size's corner, which nests in the toolbar's.
- The root does not dim itself when disabled. Base UI passes disabled to every toggle and each applies the shared disabled style, avoiding compounded opacity.
