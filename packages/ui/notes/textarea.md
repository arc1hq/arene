# Textarea

- `field-sizing: content` grows the box and also makes `rows` inert, since the content sets the intrinsic size. The floor and ceiling are `minHeight` and `maxHeight` through `xstyle`. Firefox, on the `browserslist` floor, lacks the property and keeps `minHeight` and `rows`.
- The block padding is larger than `Input`'s because a textarea has no fixed height to hold its first line clear of the frame.
- `inGroup` flattens the fill and `boxShadow` that `base` sets, so it has to merge after all three styles in `textareaStyles.base`. Passing it as `xstyle` does that. It also sets `opacity: 1`, so a disabled textarea in a group doesn't dim on top of the frame.
- It does not read `InputGroupContext`. That would make `input.tsx` a dependency of every pasted textarea, so the group form is `textareaStyles.inGroup` plus a hand-set `data-slot="input-group-control"`, and there is no `InputGroupTextarea`.
