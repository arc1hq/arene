import { Checkbox } from "@ui/base/checkbox"
import { Field, FieldLabel } from "@ui/base/field"
export default function CheckboxDisabled() {
  return (
    <Field orientation="horizontal" disabled>
      <Checkbox name="notifications" />
      <FieldLabel>Send weekly summaries</FieldLabel>
    </Field>
  )
}
