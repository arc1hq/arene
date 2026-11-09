import * as stylex from "@stylexjs/stylex"
import { Field, FieldLabel } from "@ui/base/field"
import { Textarea } from "@ui/base/textarea"

const styles = stylex.create({
  field: { width: "100%", maxWidth: "24rem" },
})

export default function TextareaDisabled() {
  return (
    <Field disabled xstyle={styles.field}>
      <FieldLabel>Message</FieldLabel>
      <Textarea id="textarea-disabled-message" placeholder="Type your message here." />
    </Field>
  )
}
