# Bubble

- The reaction chip is the card fill with a hairline, not rhea's muted fill with a cutout ring. A ghost button's hover is the muted fill, so in a muted chip the reaction buttons showed no hover in the light scheme.
- The chip keeps its padding when it holds buttons. shadcn drops it through `has-[button]:p-0`, which is off the browser floor, and without the padding a button's `radius.md` hover fill pokes out past the pill's round ends. Clipping the chip instead would cut off the button's focus ring.
- shadcn's `muted` and `tinted` are gone. `muted` was the `secondary` grey under another token name, and `tinted`, a translucent step of the near-black primary, was a third grey a shade darker.
- `ghost` keeps the padding and the transparent border, so its text starts where a framed bubble's text and the message header and footer start. shadcn zeroes the padding and has the message drop its header indent through `:has()`, which is off the browser floor. Having a ghost bubble report itself to the message instead moved the header and footer when a prerendered page hydrated.
