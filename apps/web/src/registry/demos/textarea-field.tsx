import { Field, FieldDescription, FieldLabel } from "@ui/base/field"
import { Textarea } from "@ui/base/textarea"
import { widths } from "@ui/theme/widths"

export default function TextareaField() {
  return (
    <Field xstyle={widths.sm}>
      <FieldLabel>Message</FieldLabel>
      <FieldDescription>Everyone in the lab can read it.</FieldDescription>
      <Textarea id="textarea-field-message" placeholder="Write a message to the lab." />
    </Field>
  )
}
