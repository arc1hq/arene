# Steps

- The parts are `div`s with `role="list"` and `role="listitem"`, not `ol` and `li`. Inside `.typeset`, an `ol` takes the decimal marker and, as a direct child, the prose measure (`globals.css`), and typeset's `li > p`, `li > pre` and `li > figure` rules add flow margins to the step's own content. Those rules select the children, which `steps.tsx` doesn't style, so the only reset would have been inline styles on every child. Pass `render={<ol />}` and `render={<li />}` outside typeset if you want the elements.
- The line is drawn by each step, from its number to the next, rather than as one border on the list. A single line has to be cut behind each number with a ring in the page's colour, and that ring shows as a dark halo when the steps sit on a card or a popup in dark mode.
- The number has a transparent border because its edge is only a fill, which forced colours removes. The system paints the border instead.
