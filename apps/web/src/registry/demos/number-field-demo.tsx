import * as stylex from "@stylexjs/stylex"
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldIncrement,
  NumberFieldDecrement,
  NumberFieldScrubArea,
  NumberFieldScrubAreaCursor,
} from "@ui/base/number-field"
import { Field, FieldLabel } from "@ui/base/field"

const styles = stylex.create({ field: { width: "12rem" } })
export default function NumberFieldDemo() {
  return (
    <Field xstyle={styles.field}>
      <NumberField defaultValue={100}>
        <NumberFieldScrubArea>
          <FieldLabel>Amount</FieldLabel>
          <NumberFieldScrubAreaCursor />
        </NumberFieldScrubArea>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </Field>
  )
}
