# Input

Decisions behind `src/base/input.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

`Input` is the only one of the three input controls a consumer can paste on its own; `input-group.md` and `input-otp.md` cover the other two.

- `InputGroupContext` is declared and exported from `input.tsx`, the way `ButtonGroupContext` lives in `button.tsx`: an `Input` that finds it drops its border, fill, radius and ring, and renders `data-slot="input-group-control"` instead of `data-slot="input"`. There is no `InputGroupInput` — the control detects the group rather than being a separate part, and any other control joins the same frame by carrying that `data-slot` by hand
- Inside a group the control keeps a bare `Input`'s inset on both sides and an addon eats 4px of it back with a negative margin toward the control, so only the side an addon actually sits on tightens
- Controls read Base UI validity and disabled state. The bare `aria-invalid` prop remains an explicit styling path.
- The surface is `states.fieldSurface`, merged between `states.focusRing` and `invalidRing`: after the ring because it respells the focused border and halo (a field focuses on `fieldFocusEdge` and `shadow.fieldFocus`, not the button's darker ring, since it stays focused for as long as someone types), before the invalid ring because that replaces both. `inGroup` has to respell every condition the surface writes (`backgroundColor` at rest and `:disabled`, `boxShadow` at rest and `:focus-visible`); a condition it leaves out keeps the field's fill or drop on the frameless control
