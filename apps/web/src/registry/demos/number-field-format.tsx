import * as stylex from "@stylexjs/stylex"
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldIncrement,
  NumberFieldDecrement,
} from "@ui/base/number-field"
import { Field, FieldLabel } from "@ui/base/field"

const styles = stylex.create({ field: { width: "12rem" } })
export default function NumberFieldFormat() {
  return (
    <Field xstyle={styles.field}>
      <FieldLabel>Price</FieldLabel>
      <NumberField
        defaultValue={19.99}
        min={0}
        step={0.01}
        locale="en-US"
        format={{ style: "currency", currency: "USD" }}
      >
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </Field>
  )
}
