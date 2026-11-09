import * as stylex from "@stylexjs/stylex"
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldIncrement,
  NumberFieldDecrement,
} from "@ui/base/number-field"
import { Field, FieldLabel, FieldDescription } from "@ui/base/field"
import { useState } from "react"

const styles = stylex.create({ field: { width: "12rem" } })
export default function NumberFieldControlled() {
  const [value, setValue] = useState<number | null>(5)
  return (
    <Field xstyle={styles.field}>
      <FieldLabel>Guests</FieldLabel>
      <NumberField value={value} onValueChange={setValue} min={0}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <FieldDescription>{value === null ? "No value" : `${value} guests`}</FieldDescription>
    </Field>
  )
}
