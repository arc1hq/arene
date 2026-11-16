import { Checkbox } from "@ui/base/checkbox"
import { Field, FieldLabel, FieldError } from "@ui/base/field"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"

export default function CheckboxInvalid() {
  return (
    <VStack gap={5} width="100%" maxWidth="24rem">
      <VStack gap={2}>
        <Label htmlFor="checkbox-invalid-bare">Agree to the usage policy</Label>
        <Checkbox
          id="checkbox-invalid-bare"
          aria-invalid
          aria-describedby="checkbox-invalid-bare-error"
        />
        <FieldError id="checkbox-invalid-bare-error">
          Agree to the usage policy to continue.
        </FieldError>
      </VStack>
      <Field invalid>
        <FieldLabel>Agree to the usage policy</FieldLabel>
        <Checkbox />
        <FieldError>Agree to the usage policy to continue.</FieldError>
      </Field>
    </VStack>
  )
}
