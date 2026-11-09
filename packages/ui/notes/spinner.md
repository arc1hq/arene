# Spinner

- There is no `size` prop. The spinner reads `--carbon-icon-size`, so inside a small button or a badge it matches the icons beside it, and a `size` prop would pin it to one length. A standalone spinner is sized through `xstyle`.
- It reads the variable itself instead of relying on `interop.css`'s `:where(.carbon-icons) svg` rule, because the `ring` and `dots` variants render a `span`, and a spinner outside a `.carbon-icons` control still needs the fallback size.
