# Toggle Group

- There is no shadcn `type` adapter. Base UI uses an array value for single and multiple selection, and `multiple` keeps the primitive's API and arrow-key navigation.
- A segmented group and a group with nonzero spacing publish a `null` `ButtonGroupContext`, so an enclosing button group cannot square their items.
- Inside a toolbar a segmented group draws no well of its own, because the toolbar already is one and says so through `ToggleGroupContext`'s `onWell`.
- The root does not dim when disabled. Base UI passes `disabled` to every toggle and each applies `states.disabled`, so dimming the root too would compound the opacity.
