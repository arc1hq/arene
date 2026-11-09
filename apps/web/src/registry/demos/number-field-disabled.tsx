import * as stylex from "@stylexjs/stylex"
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldIncrement,
  NumberFieldDecrement,
} from "@ui/base/number-field"
import { Field, FieldLabel, FieldError } from "@ui/base/field"
import { VStack } from "@ui/base/stack"

const styles = stylex.create({ field: { width: "12rem" } })
export default function NumberFieldDisabled() {
  return (
    <VStack gap={4}>
      {(["disabled", "readOnly", "invalid", "disabled-invalid"] as const).map((state) => (
        <Field
          key={state}
          xstyle={styles.field}
          disabled={state.includes("disabled")}
          invalid={state.includes("invalid")}
        >
          <FieldLabel>{state}</FieldLabel>
          <NumberField defaultValue={10} readOnly={state === "readOnly"}>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
          {state.includes("invalid") && <FieldError>Enter a different amount.</FieldError>}
        </Field>
      ))}
    </VStack>
  )
}
