# Popover

Decisions behind `src/base/popover.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

`src/base/popover.tsx` is Base UI's `Popover` on the shared popup surface. Its
enter and exit styles read Base UI's `transitionStatus` and resolved `side`
through `stateStyles`.

- `PopoverClose` is exported even though shadcn's popover does not. Base UI
  traps focus in a `modal` popover only when it finds a `Close` inside the
  popup, so the part is what makes `modal` safe rather than a convenience
