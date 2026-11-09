# Checkbox Group

- The root adds layout only. Base UI owns the value array, parent selection and Field integration. Disabled and invalid styling stays on each Checkbox so the group does not multiply opacity or draw a ring around the entire list.
- FieldItem isolates each choice's label context while the enclosing Field validates the complete value array. Sibling labels and native button checkboxes keep disabled label and control opacity separate.
- Checkbox's indicator reads resolved Base UI state, including the parent checkbox's computed indeterminate state.
