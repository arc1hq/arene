# Input

- There is no `InputGroupInput`. An `Input` that finds `InputGroupContext` renders `data-slot="input-group-control"`, and that attribute is the whole contract: `InputGroup` tracks focus and the addons forward clicks by it, so any other control joins the frame by carrying it.
- `states.fieldSurface` is merged after `states.focusRing` because it re-spells the focused border and halo: a field stays focused while someone types, so it gets `shadow.fieldFocus` instead of the button's ring. It comes before `invalidRing`, which replaces both.
- `inGroup` has to re-spell every condition the surface writes (`backgroundColor` at rest and `:disabled`, `boxShadow` at rest and `:focus-visible`). A condition it leaves out keeps the field's fill or drop on the frameless control.
- `readOnly` re-spells `borderColor` and `boxShadow` without their `:hover` and halo entries, because a later StyleX style replaces a property with all its conditions. It keeps the `color.ring` focus border, since that carries the 3:1. Textarea, InputOTP and InputGroup carry their own copy so none of them imports this file.
- `sm` keeps `text.base` below `md`. Mobile browsers zoom into a field under 16px.
