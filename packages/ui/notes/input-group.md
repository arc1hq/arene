# Input Group

- shadcn builds this on `:has()`. The replacements: focus is React state from a `focus` event whose target is the `input-group-control` slot; `disabled` and `invalid` come from field state or the group's props and reach the control through `InputGroupContext`; block addons get their own row from `flex-wrap` and a `100%` basis, which needs `minHeight` on the frame, not `height`.
- The control keeps a bare `Input`'s inset on both sides, and an addon takes 4px back with a negative margin toward it, so only the side an addon sits on tightens.
- The frame is a `div` and never matches the field's `:focus-visible`, so focus applies `states.fieldFocused`. `states.ring` is the button's darker ring, and it writes `boxShadow` alone, which would drop the field's shadow.
- The frame's edge is `--arene-border-color`, which inherits. `ghost` and `link` buttons set it to transparent in `button.tsx`; without that an `InputGroupButton` would draw the frame's hairline.
- `buttons.xs` and `buttons.sm` set `--arene-button-radius` to `radius.lg` less the vertical gap to the frame (4px for a 24px button in a 32px frame, 2px for 28px). The inline gap is a pixel larger, so the corner matches the vertical one. The radius shares a namespace with `boxShadow: "none"` because a style holding only a custom property fails TypeScript's weak-type check against `StyleXStyles`.
- There is no `InputGroupTextarea`. `Textarea` doesn't read the group context, so it joins with `data-slot="input-group-control"` and `textareaStyles.inGroup` by hand, as any consumer control would.
- An `Input` in the group is `s8` less the frame's two 1px borders. At a full `s8` it overflowed the frame's `minHeight`, and the frame grew to 34px.
