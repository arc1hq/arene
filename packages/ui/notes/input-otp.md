# Input OTP

Decisions behind `src/base/input-otp.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

- `InputOTP` is Base UI's `OTPField`, not shadcn's wrapper around the `input-otp` package. Every slot is a real `<input>`, so the caret, the selection and the mobile keyboard are the browser's; there is no fake blinking caret, no hidden input over the slots and no `index` prop, since a slot reads its position from the composite list. The trade is a different API surface: `length` not `maxLength`, `validationType` not `pattern`, `onValueChange` not `onChange`
- A slot squares its inner corners only inside an `InputOTPGroup`, which it learns from `InputOTPGroupContext`. A slot rendered straight into the root keeps all four borders, so the root's `gap` never leaves a run of boxes with one side missing
- `InputOTP` keeps `invalid` for bare controls. Slots also read Base UI field validity; the root dims once so disabled slots do not compound opacity.
- Slots take `states.fieldSurface`. In a group the drop moves to the group's own rounded box and `slotJoined` takes it off each slot, so the shared seams never stack a drop; a focused joined slot keeps only its halo
