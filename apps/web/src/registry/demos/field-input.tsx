import { Field, FieldDescription, FieldGroup, FieldLabel } from "@ui/base/field"
import { Fieldset } from "@ui/base/fieldset"
import { Input } from "@ui/base/input"
import { widths } from "@ui/theme/widths"

export default function FieldInput() {
  return (
    <Fieldset xstyle={widths.xs}>
      <FieldGroup>
        <Field>
          <FieldLabel>Username</FieldLabel>
          <Input id="field-input-username" type="text" placeholder="turing" />
          <FieldDescription>Other researchers find you by this name.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel>Password</FieldLabel>
          <FieldDescription>Use 8 characters or more.</FieldDescription>
          <Input id="field-input-password" type="password" placeholder="••••••••" />
        </Field>
      </FieldGroup>
    </Fieldset>
  )
}
