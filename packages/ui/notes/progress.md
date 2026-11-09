# Progress

Decisions behind `src/base/progress.tsx` that the code does not state. Read this before editing that file; add to it when you make a choice a reader could not derive from the code.

The part that moves is the part Base UI writes, so the component's job is to name what may animate.

- Base UI writes the progress indicator's width as an inline percentage, which is why the transition names `width` and nothing else. shadcn's `transition-all` also animates the track's fill and the rounding, and there is no frame where either changes
- The track sets `overflow-x: hidden`, so the bar's leading edge takes the track's rounding and the indeterminate sweep stays inside it
- `value={null}` is indeterminate, and Base UI then gives the indicator no inline width at all. The component supplies the quarter width and the `translateX(-100%)` to `translateX(400%)` sweep; the end offset is four times the bar's own width, which is exactly the far edge. Both keyframes sit in `progress.tsx`, since `stylex.keyframes` only resolves in the module that reads it
- The reduced-motion branch swaps the sweep for a full-width opacity pulse rather than the usual `0s`. It is the one place in carbon where the setting replaces one motion with another: an indeterminate bar's movement is the whole message, and a static bar reads as a stalled determinate one
- `ProgressValue` with no `format` divides the value by 100 and prints a percent. That is Base UI's default, not ours, so a demo appends no `%` of its own and `format` is the way to anything else
- The track is the slider's groove (`shadow.groove`) and the indicator carries the primary button's sheen, so the three bars read as one family with the keys. The sheen was checked at the 4px height in both schemes: it lands as a light along the top edge rather than a visible gradient, and Meter inherits both through `progressStyles`
