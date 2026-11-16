import * as stylex from "@stylexjs/stylex"
import { Fieldset, FieldsetLegend } from "@ui/base/fieldset"
import { Field, FieldLabel } from "@ui/base/field"
import { Input } from "@ui/base/input"

const styles = stylex.create({ fieldset: { width: "20rem" } })

export default function FieldsetDemo() {
  return (
    <Fieldset xstyle={styles.fieldset}>
      <FieldsetLegend>Personal information</FieldsetLegend>
      <Field>
        <FieldLabel>First name</FieldLabel>
        <Input placeholder="Emmy" />
      </Field>
      <Field>
        <FieldLabel>Last name</FieldLabel>
        <Input placeholder="Noether" />
      </Field>
    </Fieldset>
  )
}
