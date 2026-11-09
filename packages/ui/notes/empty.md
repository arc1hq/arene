# Empty

- `EmptyHeader` exists because the spacing has two rhythms: media, title and description sit `s1` apart, the content follows at `s6`. One gap on the root can't express both.
- `EmptyMedia` carries a `marginBlockEnd` despite the no-margins rule. The tile sits further from the title than the title from its description, and a flex gap can't vary between siblings.
