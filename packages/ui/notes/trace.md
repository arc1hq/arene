# Trace

- shadcn styles whatever wraps a line (a link, a dialog trigger) from the list, with `*:has-[>[data-slot=trace-line]]`. `:has()` is off the browser floor, so the line is rendered as that element through `render` instead. An exported `action` style for the consumer's wrapper was tried first: it took a second element and a custom property for one row, and a wrapper that left it out was an unstyled link.
- A Base UI trigger goes inside the line's `render` (`<TraceLine render={<DialogTrigger />}>`), not the other way round. The triggers expect a native `button`, and the line renders a `span` by default.
- `TraceCollapsibleTrigger` is the one wrapper arene renders, so it styles itself and sets `--arene-trace-line-color` on hover for the line inside it, the way the collapsible trigger publishes its open state. An error line writes its own `color`, which drops both hover colours with it.
- The collapsible's chevron is drawn by the line, from a context the trigger provides, rather than by the trigger after its children. Inside the line it inherits the error colour, and as a `TraceIcon` it takes the pending dim; shadcn reaches it from the trigger with `has-[[data-status=error]]`.
- A trailing icon sits a step closer to the text before it. shadcn selects it as a sibling after the title; here every icon but the line's first child pulls back by `space.s1`, which is the same set of icons in every layout the docs show.
- The space above the detail is padding on the collapsible's inner element and the guide line is a second element inside it, so the guide starts below the gap instead of running through it.
- `--arene-icon-size` is set on the list, not the line, because the detail indents its guide to the centre of the line's icon and is the line's sibling, so it cannot read a variable the line sets.
- The hidden status text is the line's last child, after the chevron. As the first child it took `:first-child` from the leading icon, which then pulled back by `space.s1`.
- A pending line dims only its icons. Dimming the whole line took the title and description below 4.5:1, so the icon carries "not yet reached" and the text stays at `mutedForeground`.
