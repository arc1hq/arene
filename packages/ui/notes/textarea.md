# Textarea

Decisions behind `src/base/textarea.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

`Textarea` keeps its native host outside a field. Inside one, `Field.Control` composes that host to register its value, label, validation and disabled state.

- `field-sizing: content` is what makes the box grow, and it is also what makes
  `rows` inert — the intrinsic size comes from the content, so the attribute has
  nothing to set. A consumer moves the floor and the ceiling with `minHeight`
  and `maxHeight` through `xstyle`. The property is off the `browserslist`
  floor in Firefox, where the control keeps `minHeight` and its own `rows`
- The block inset is one step above `Input`'s. An input's 32px height holds its
  single line clear of the frame; a textarea has no height of its own, so the
  padding is the only thing doing it
- `textareaStyles.base` is three styles, the control's frame,
  `states.focusRing` and `states.fieldSurface`, which is what makes `inGroup`
  order-dependent: it flattens the fill and `boxShadow`, so it has to be spread
  _after_ `base` rather than beside it. Taking part of the list drops the ring
  or the surface with no error
- It does **not** read `InputGroupContext`. Doing so would make `input.tsx` a
  dependency of every pasted textarea, for a case most consumers never hit, so
  the group form is the exported `textareaStyles.inGroup` map plus a hand-set
  `data-slot="input-group-control"`. That is the escape hatch the input group's
  docs already point at, which is why there is no `InputGroupTextarea`
