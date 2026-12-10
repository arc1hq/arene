# Card

- The rim is drawn on a `::after` above the children, not as part of the root's `shadow.raised`. An inset shadow paints under the children, so the footer's tray fill covered it, and in dark the card lost its edge along the tray.
- The focus ring for a card rendered as a link or button is spelled in the root's own `boxShadow`. `states.focusRing` and `states.rowFocusRing` both set `boxShadow`, and merged after the root they would replace `raisedOuter` with every one of its conditions.
