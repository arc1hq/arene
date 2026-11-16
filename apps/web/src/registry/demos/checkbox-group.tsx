import { Checkbox } from "@ui/base/checkbox"
import { CheckboxGroup } from "@ui/base/checkbox-group"
import { Field, FieldDescription, FieldItem, FieldLabel } from "@ui/base/field"
const items = [
  { value: "raw-data", label: "Raw data" },
  { value: "plots", label: "Plots" },
  { value: "lab-notes", label: "Lab notes" },
  { value: "instrument-logs", label: "Instrument logs" },
]
export default function CheckboxGroupExample() {
  return (
    <Field name="export-items">
      <FieldLabel nativeLabel={false} render={<div />}>
        Include in the export:
      </FieldLabel>
      <FieldDescription>Choose what goes into the exported notebook.</FieldDescription>
      <CheckboxGroup defaultValue={["raw-data", "plots"]}>
        {items.map(({ value, label }) => (
          <FieldItem key={value}>
            <FieldLabel>
              <Checkbox value={value} />
              {label}
            </FieldLabel>
          </FieldItem>
        ))}
      </CheckboxGroup>
    </Field>
  )
}
