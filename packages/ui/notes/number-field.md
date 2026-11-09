# Number Field

- A disabled group dims its frame once, so the input (through `inputStyles.inGroup`) and the steppers (through `undim`) clear their own opacity. `undim` applies only when the group is disabled: a stepper disabled because the value hit a bound still dims on its own.
