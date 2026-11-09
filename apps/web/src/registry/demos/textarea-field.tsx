import * as stylex from "@stylexjs/stylex"
import { Field, FieldDescription, FieldLabel } from "@ui/base/field"
import { Textarea } from "@ui/base/textarea"

const styles = stylex.create({
  field: { width: "100%", maxWidth: "24rem" },
})

export default function TextareaField() {
  return (
    <Field xstyle={styles.field}>
      <FieldLabel>Message</FieldLabel>
      <FieldDescription>Enter your message below.</FieldDescription>
      <Textarea id="textarea-field-message" placeholder="Type your message here." />
    </Field>
  )
}
