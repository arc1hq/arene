import { Switch } from "@ui/base/switch"
import { Field, FieldLabel, FieldError } from "@ui/base/field"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"

export default function SwitchInvalid() {
  return (
    <VStack gap={5} width="100%" maxWidth="24rem">
      <VStack gap={2}>
        <Label htmlFor="switch-invalid-bare">Agree to the usage policy</Label>
        <Switch
          id="switch-invalid-bare"
          aria-invalid
          aria-describedby="switch-invalid-bare-error"
        />
        <FieldError id="switch-invalid-bare-error">
          Agree to the usage policy to continue.
        </FieldError>
      </VStack>
      <Field invalid>
        <FieldLabel>Agree to the usage policy</FieldLabel>
        <Switch />
        <FieldError>Agree to the usage policy to continue.</FieldError>
      </Field>
    </VStack>
  )
}
