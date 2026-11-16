import { Field, FieldLabel } from "@ui/base/field"
import { Textarea } from "@ui/base/textarea"
import { widths } from "@ui/theme/widths"

export default function TextareaDisabled() {
  return (
    <Field disabled xstyle={widths.sm}>
      <FieldLabel>Message</FieldLabel>
      <Textarea id="textarea-disabled-message" placeholder="Write a message to the lab." />
    </Field>
  )
}
