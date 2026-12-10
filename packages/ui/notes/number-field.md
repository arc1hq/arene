# Number Field

- A disabled group dims its frame once, so the input (through `inputStyles.inGroup`) and the steppers (through `styles.undim`) clear their own opacity. `undim` applies only when the group is disabled: a stepper disabled because the value hit a bound still dims on its own, through the Button's `states.disabledFocusable`.
- `size` sits on the root and reaches the group and a lone input through context, because the group's `InputGroup` and the input both size themselves.
