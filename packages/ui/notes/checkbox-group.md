# Checkbox Group

- Disabled and invalid styling stays on each `Checkbox`, not the group root, so opacity does not compound and no ring is drawn around the whole list.
- The root carries `aria-disabled` when it or its field is disabled. A group label is tied to the `role="group"` root by `aria-labelledby`, and assistive tech and axe treat that label as disabled text only when the element it names says so.
