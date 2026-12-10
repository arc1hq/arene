# Avatar

- The hairline is an inset shadow on a `::after` over the avatar and the group tally alike. On the element itself the image would cover it, since an inset shadow paints under the children. A group member's `boxShadow` is then only the cutout ring, so the edge survives it.
