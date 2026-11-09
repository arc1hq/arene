import { Checkbox } from "@ui/base/checkbox"
import { Field, FieldLabel, FieldError } from "@ui/base/field"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"

export default function CheckboxInvalid() {
  return (
    <VStack gap={5} width="100%" maxWidth="24rem">
      <VStack gap={2}>
        <Label htmlFor="checkbox-invalid-bare">Accept terms and conditions</Label>
        <Checkbox
          id="checkbox-invalid-bare"
          aria-invalid
          aria-describedby="checkbox-invalid-bare-error"
        />
        <FieldError id="checkbox-invalid-bare-error">
          You must accept the terms to continue.
        </FieldError>
      </VStack>
      <Field invalid>
        <FieldLabel>Accept terms and conditions</FieldLabel>
        <Checkbox />
        <FieldError>You must accept the terms to continue.</FieldError>
      </Field>
    </VStack>
  )
}
