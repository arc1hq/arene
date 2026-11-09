# Field

Decisions behind `src/base/field.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

`Field` wraps Base UI's `Field.Root` with the existing layout. Labels, descriptions and errors inside it use Base UI parts; standalone labels, descriptions and errors keep their native hosts for choice cards and grouped form messages.

- shadcn builds the field on `:has()` and child selectors: `items-start` when a
  `FieldContent` is present, `flex-auto` on a direct-child label, the choice
  card when a label wraps a field. `:has()` is off the browser floor and StyleX
  has no child selectors, so each one is replaced. `Field` and `FieldLabel`
  scan their direct `children` with `Children.toArray` for a `FieldContent` or
  a `Field`, which is the same test as `:has(> …)`. Everything else travels
  down through `FieldContext`: orientation and `inContent`, which `FieldContent` sets so a label knows it is in the text
  column rather than the row
- `orientation="responsive"` is a container query. `FieldGroup` declares
  `containerType: inline-size` with the name `field-group`, and the field's
  styles nest ` field-group (width >= 28rem)` values. Outside a group
  there is no container and the field stays vertical. shadcn's `:*:w-auto`
  cannot reach a child, so `fieldStyles.control` is exported for the consumer
  to put on a stretching control
- The choice card's `checked` state is a prop on `FieldLabel`, mirrored as
  `data-checked`, because the label cannot see the control. Its focus ring is
  React state from the `focus` event that bubbles out of the control, gated on
  `event.target.matches(":focus-visible")` so a mouse click does not paint it.
  `:focus-within` would
- `FieldGroup` and the new `Fieldset` use `VStack` with a `gap` prop. That replaces
  shadcn's `data-slot="checkbox-group"` hack for tightening a checkbox list
- `FieldSeparator` places a `Separator` absolutely at the row's midpoint and
  knocks it out behind its children with a `background` in the page colour,
  because the separator has no way to know which surface it sits on
- A legend is not a flex item, so it carries its own `marginBlockEnd`. shadcn
  pulls a following description back with `[[data-variant=legend]+&]:-mt-1.5`;
  that sibling rule is dropped and the 6px stays
- Links inside `FieldDescription` are consumer markup, styled from
  `interop.css` under `:where([data-slot="field-description"]) a`
- The React Hook Form guide is `content/docs/forms/react-hook-form.mdx`, in a
  `forms` sidebar section added to `docsSectionOrder`. Its demos import
  `react-hook-form`, `/resolvers/zod` and `zod`, all `apps/web`
  dependencies, and show submitted values inline in a `<pre>` so the submitted payload remains visible

- `FieldStateContext` publishes the public root render callback state, since Base UI does not export its internal context hook. Explicit `invalid` remains a styling request even when disabled; Base UI suppresses disabled validity, so the bridge preserves that request for the rings. It does not change Base UI validation or submission.
- Fieldset parts live in `fieldset.tsx`; callers import `Fieldset` and `FieldsetLegend` there.
- `FieldValidity` exposes the public validity render function. Outside a field, `FieldError` retains standalone error-array rendering. Inside it, `match` and native validation messages belong to Base UI.

- Base UI separates the externally supplied `invalid` flag from native `ValidityState`. `FieldError` uses an explicit match for external error arrays or content on an invalid field, while preserving a caller’s `match` and Base UI-generated native/server messages.

- FieldItem wraps the public Base UI item context for grouped choices. It isolates each option’s label and description without creating another Field or splitting the group’s shared validation.

- The choice card is a raised panel (`shadow.raised` on `color.card`) with a transparent 1px border at rest, so the selected edge (`--carbon-border-color` at `color.foreground`) and the focus ring draw without moving the inset. The lift travels as `--carbon-field-card-surface`: `states.ring` writes `boxShadow` outright, so `cardFocused` is merged after it and spells the lift with the halo appended. Selection is an edge, not a tint: the old primary-tinted fill was a few percent off white and did not read as chosen on a monochrome card. There is no hover fill; the card is a surface, and a row highlight on it read as a second, unrelated state
