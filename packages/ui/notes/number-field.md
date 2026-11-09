# Number Field

- Group composes Base UI's public render state into InputGroup. InputGroup owns focus, disabled fill, and the invalid ring; the input joins its control slot. The stepper buttons compose into InputGroupButton, with only one StyleX merge on each element.
- Group and stepper adapters pass the original NumberField state to consumer render callbacks. Refs and event handlers remain in the props Base UI merges.
- A disabled group dims its frame once. Its input and stepper buttons clear their own opacity; a stepper disabled only by a boundary keeps its individual dimming.
- The root retains Base UI's numeric value, formatting, validation and scrubbing behavior. No text-to-number adapter or Field.Control wrapper sits between it and Field.
