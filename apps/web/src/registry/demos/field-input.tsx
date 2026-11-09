import * as stylex from "@stylexjs/stylex"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@ui/base/field"
import { Fieldset } from "@ui/base/fieldset"
import { Input } from "@ui/base/input"

const styles = stylex.create({
  fieldset: { width: "100%", maxWidth: "20rem" },
})

export default function FieldInput() {
  return (
    <Fieldset xstyle={styles.fieldset}>
      <FieldGroup>
        <Field>
          <FieldLabel>Username</FieldLabel>
          <Input id="field-input-username" type="text" placeholder="Max Leiter" />
          <FieldDescription>Choose a unique username for your account.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel>Password</FieldLabel>
          <FieldDescription>Must be at least 8 characters long.</FieldDescription>
          <Input id="field-input-password" type="password" placeholder="••••••••" />
        </Field>
      </FieldGroup>
    </Fieldset>
  )
}
