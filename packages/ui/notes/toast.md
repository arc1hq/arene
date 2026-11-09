# Toast

- Every toast behind the front one takes `--toast-frontmost-height`, so the collapsed stack reads as one card with edges peeking below.
- The root's `::after` is a hover bridge over the gap to the next toast, so the pointer can travel down a fanned stack without collapsing it. It is a pseudo-element because a real child would sit inside the content's `overflow: hidden`.
- The `zIndex` expression is its own namespace, `stackOrder`, so its `oxlint-disable` pragma covers one declaration. The `valid-styles` rule only accepts a literal number for `zIndex`.
- `ToastList` renders title, description and action unconditionally. Base UI's parts return `null` when the toast has no value for them.
