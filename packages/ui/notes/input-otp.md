# Input OTP

- `InputOTP` is Base UI's `OTPField`, not the `input-otp` package shadcn wraps. Every slot is a real `<input>`, so caret, selection and the mobile keyboard are the browser's, and a slot reads its index from the composite list. The props differ from shadcn's: `length` not `maxLength`, `validationType` not `pattern`, `onValueChange` not `onChange`.
- Only the root applies `states.disabled`. Dimming each slot as well would compound the opacity.
- In a group the field drop sits on the group's rounded box and `slotJoined` removes it from each slot, so the shared seams don't stack drops. A focused joined slot keeps only its halo.
