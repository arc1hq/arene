import * as stylex from "@stylexjs/stylex"
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldIncrement,
  NumberFieldDecrement,
} from "@ui/base/number-field"
import { Field, FieldLabel, FieldDescription } from "@ui/base/field"

const styles = stylex.create({ field: { width: "12rem" } })
export default function NumberFieldBounds() {
  return (
    <Field xstyle={styles.field}>
      <FieldLabel>Quantity</FieldLabel>
      <NumberField min={0} max={10} step={2} defaultValue={2}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <FieldDescription>Between 0 and 10, in steps of 2.</FieldDescription>
    </Field>
  )
}
