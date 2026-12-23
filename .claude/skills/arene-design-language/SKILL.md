---
name: arene-design-language
description: The visual principles behind arene, a React design system on Base UI and StyleX, covering insets, nested corners, alignment, page layout, surfaces, hierarchy and motion, with the reasoning and the exceptions. Use when designing or reviewing how a component or page looks, or when a value looks wrong and you need to know whether it is. Read it before building UI with arene components.
---

# arene's design language

The tokens and the code rules are in arene's guides: [Styling](https://www.arene.style/docs/styling.md), [Layout](https://www.arene.style/docs/layout.md) and [Theming](https://www.arene.style/docs/theming.md). Inside the arene repository they are also in the `design` skill. This skill gives the reasoning behind those defaults, so you can apply it to a part they don't cover. A principle holds until the content argues against it. When you break one, the reason should be visible in the code or written down next to it.

## Restraint

- Every treatment has a job. A shadow shows that something floats, can be pressed, or separates a panel from its tray. A border outlines a focusable control. Hue reports status. Mono marks machine text. If you can't name the job, leave the treatment out.
- Change one lever at a time. A description differs from its title in colour, not in colour, size and weight together.
- Choose a material by what the user does with the part: reads it (flat with a hairline), presses it (key), types into it (field), chooses inside it (well), or uses it while it floats (popup). It also has to read against its background. A white key on a white page shows no state, so a pressed toggle outside a well is a flat fill.

## Insets

- **An equal inset makes a child look centred.** A popup pads `s1` on every side, and its items stack with no gap, so a highlighted item is a smaller copy of the popup. The equal inset applies to the child's box, not its text. Item text sits 10px in on x and 8px on y, and the 10px matches the trigger's padding, so text in the popup starts where the trigger's text does.
- **Text parts are wider than they are tall.** The line box already adds vertical space, so inline padding is larger than block padding. There is no fixed ratio: the inline value comes from what the text has to line up with. Equal padding suits square or framed content, such as an icon button or a popover.
- **Controls set a height, and rows set padding.** A row's height comes from its padding plus the line, so wrapped text grows the row instead of clipping.
- **Spacing reflects grouping.** The gap inside a container is never larger than its padding. Title and description are tight, a label is `s2` from its control, and sections are about four times the space inside a group.
- **A part that bleeds to the edge cancels the container's padding** with a matching negative margin. Separators and tray footers do this.
- **Measure the inset that really separates the two edges.** In Select, the `s1` belongs to the group, not the popup.

## Corners

- **A nested radius is the outer radius minus the inset.** With the same radius inside and out, the gap is wider at the corners than along the sides. The container publishes its radius as a variable and the child subtracts the real inset, using `max(0px, …)` when a consumer can shrink the outer radius. Two levels go 12 → 8 → 4.
- **A child flush with an edge keeps the full radius on that edge.** A tray footer has no side inset, so the body's bottom corners stay `xl`.
- **Padding can protect a child instead of a formula.** A small hover radius inside a pill stays clear of the round ends because the pill keeps its padding.
- **Groups round only their outer corners,** using the group's radius so a small group gets small corners. Surfaces that fill the screen go square.
- **Radius follows size and role.** A surface is one step rounder than the items it holds. A small box needs a smaller radius (a 16px checkbox uses `sm`). A pill is any part whose radius is at least half its height.

## Alignment

- **One text edge per column.** Labels, headings, captions and addons take the inline padding of the items below them. When only some rows have a glyph, the rows without one are inset by padding + glyph + padding.
- **The icon side gets the square button's inset.** A leading icon's padding is `(height − glyph) / 2`, so an icon-only button and an icon-plus-label button put the glyph in the same place.
- **Optical alignment is a sum.** To put a ghost button's glyph on the content edge, pull the button back by half its slack: an `icon-xs` button is 24px around a 12px glyph, so it moves `-s1_5`. To centre an icon on the first line of text, shift it by half the difference between the line height and the icon, (20 − 16) / 2 = 2px. Half steps on the spacing scale exist so these sums come out exact. If a value only looks right, find the sum it approximates and write that sum.

## Pages

- **The page title and the content share one edge.** Give the header and the page body the same inline inset, so the title starts where the first card's text starts. Measure both x-positions in a screenshot; they should match.
- **The page has one gutter.** Use the same space from the header to the content, between cards, and between sections, unless the grouping calls for more.
- **Cards in one row are equal in height.** Let the row stretch them, and let the content inside fill the card, such as a chart that grows to the card's height.
- **Cap the width of forms and reading text** with the `width` scale. Let tables and charts take the full width.
- **At 375px, stack and don't wrap.** A row of controls stacks in priority order, and the primary action stays reachable. A control that can't fit becomes a smaller form of itself: pagination becomes previous and next, and a labelled button becomes an icon button with an `aria-label`. Controls keep their height.
- **Numbers are right-aligned and use `tabular-nums`.** Colour a delta by whether the change is good, not by its direction, so falling churn reads as success.

## Light

- Every state that matters has to survive forced colours, where shadows and fills are repainted. A focus ring has a transparent outline underneath that the system paints; a state shown only by a fill gets an outline or a system colour.
- Light falls from above. A raised part has a top highlight and a short drop shadow. A sunken part has a shade along its top inside edge. Depth comes only from light, never from hue.
- A surface's edge is a hairline ring inside its shadow. A control's edge is a real border, because a ring outside the box makes a button look larger. Don't stack two outlines: if the panel inside a tray already has an edge, the tray has none.
- Dark mode is the same light on a darker material. Elevation shows as lightness, highlights become faint, and shadows get much stronger, because a light shadow disappears on a dark background. Surfaces form one ladder, `surfaceContainerLowest`, `surfaceContainerLow`, `surface`, `surfaceContainer`, `surfaceContainerHigh`, `surfaceContainerHighest`, and each is one step lighter than the one below it: tray, sidebar, page, card, popup, key. The page is a dark grey rather than near-black, because a recess needs room to be darker than the page. Two levels with the same fill read as one surface, however good the ring is.
- A sunken part (a well) is darker than whatever holds it, in both schemes. Make it translucent rather than a fixed colour, so it stays below a page, a card or a tray alike.
- **A tray holds panels, and the gap between them equals the inset around them.** The tray is darker than the page, so the panels read as raised without a heavier shadow. Split it by what the user does: the field and the results are each a panel, a preview and its code are too, while titles and key hints sit on the tray. In arene, merge `states.tray`, `states.trayStack` and `states.trayPanel`, which take the padding, gap and corners from one pair of variables.
- A hairline is one device pixel: 0.5px on a 2x screen, 1px on a 1x screen. A soft 2px edge reads as blur, not as an edge. The rim inside a raised surface is unblurred and sits above children that have their own fill.

## Hierarchy and colour

- Use colour first, `foreground` against `mutedForeground`. If that isn't enough, add one size step and weight 500. Labels are sentence case and never uppercase.
- The neutrals carry no hue. Hue means status, and destructive is a tint everywhere, the destructive button included.
- Text in a hue uses that hue's ink (`infoInk`, `destructiveInk`), never the solid. The solid is tuned for icons and fills, and as text it falls short of 4.5:1.
- Supporting glyphs such as chevrons and addons are muted. They can turn `foreground` when their trigger is hovered.

## Motion

- Motion shows that a state changed, then stops. Colour fades. Geometry glides on a curve that never goes past 1, so nothing bounces. Popups scale from where they open.
- An exit is faster than its entry. Someone who closes a dialog has finished with it and is waiting for what is underneath. A dialog, sheet, drawer, menu or other popup enters decelerating and leaves in three quarters of the time on an ease-in curve. A drawer dismissed by a swipe keeps its decelerating curve, because it is already moving under the finger.
- Reduced motion turns movement off. The exception is motion that carries the information: a spinner keeps turning, and a sweep becomes a pulse.

## Small details

- Controls keep the arrow cursor, as native apps do. Only links show the hand, because only a link navigates.

- A transparent border at rest keeps the layout still when a state colours the border.
- An active label thickens with a hairline text stroke instead of a heavier weight, so it doesn't reflow.
- Digits that change in place use `tabular-nums`.
- The press scale applies only under `(hover: hover)` and only to raised buttons outside a group. A 1px drop read as the button moving.
- A select that opens over its trigger doesn't scale, so the chosen item stays over the text it covers.
- A field focuses by turning its border the ring colour and adding a soft halo. The halo alone stays on while someone types, but it is too faint to find, so the border carries the 3:1. A row has no border, so its ring is solid to keep 3:1 contrast.
- A disabled group dims its members, not itself, so the opacity doesn't compound.
- Inputs are 16px on small screens, because mobile browsers zoom into smaller fields.
- An icon changes weight only to fix how it renders, such as bold at 11px.

## Check it by looking

Before you call a page done, screenshot it at 1440px and at 375px, in light and in dark. On each screenshot, check that edges line up, insets are equal, cards in a row match in height, nothing wraps awkwardly or is clipped, and nothing scrolls sideways. Fix what you find, then take the screenshots again.
