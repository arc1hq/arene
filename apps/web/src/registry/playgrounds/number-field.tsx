import { Field, FieldLabel } from "@ui/base/field"
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
  NumberFieldScrubAreaCursor,
} from "@ui/base/number-field"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./number-field.controls"

export default function NumberFieldPlayground({
  size,
  readOnly,
  disabled,
  invalid,
}: PlaygroundValues<typeof controls>) {
  return (
    <Field disabled={disabled} invalid={invalid} xstyle={widths.narrow}>
      <NumberField defaultValue={100} size={size} readOnly={readOnly}>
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
