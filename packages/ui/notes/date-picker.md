# Date Picker

- The parts are a Popover and a field-styled trigger, and the Calendar is composed in by the consumer, so every Calendar mode works without a prop for each. `DatePickerContent` imports `focusableDay` from the calendar, and that import is also what makes the registry add the calendar along with the date picker.
- `initialFocus` moves focus to the selected day, or to today, instead of Base UI's first tabbable element, which would be the previous-month arrow. That matches the WAI-ARIA date picker dialog pattern. The popup ref is merged by hand because `PopoverContent` passes `ref` straight to the popup and a consumer's ref would otherwise replace ours.
