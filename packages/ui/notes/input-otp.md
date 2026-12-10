# Input OTP

- `InputOTP` is Base UI's `OTPField`, not the `input-otp` package shadcn wraps. Every slot is a real `<input>`, so caret, selection and the mobile keyboard are the browser's, and a slot reads its index from the composite list. The props differ from shadcn's: `length` not `maxLength`, `validationType` not `pattern`, `onValueChange` not `onChange`.
- Only the root applies `states.disabled`. Dimming each slot as well would compound the opacity.
- In a group the field drop sits on the group's rounded box and `slotJoined` removes it from each slot, so the shared seams don't stack drops. A focused joined slot keeps only its halo.
- A slot is named in a `render` callback, because its index and the length exist only in Base UI's render state. Base UI drops an `aria-label` prop on the first input and labels every slot with the field label, so the callback names the first slot only when no label reaches it and gives the others `labels.slot` instead of the field label. A consumer's `render` element goes through `SlotElement`, a `useRender` part, so its ref and props still merge.
