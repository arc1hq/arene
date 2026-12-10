import { Field, FieldError, FieldLabel } from "@ui/base/field"
import { Label } from "@ui/base/label"
import { NativeSelect, NativeSelectOption } from "@ui/base/native-select"
import { VStack } from "@ui/base/stack"

function Options() {
  return (
    <>
      <NativeSelectOption value="" disabled>
        Select a plan
      </NativeSelectOption>
      <NativeSelectOption value="hobby">Hobby</NativeSelectOption>
      <NativeSelectOption value="pro">Pro</NativeSelectOption>
      <NativeSelectOption value="team">Team</NativeSelectOption>
    </>
  )
}

export default function NativeSelectInvalid() {
  return (
    <VStack gap={5}>
      <VStack gap={2}>
        <Label htmlFor="native-select-invalid">Plan</Label>
        <NativeSelect
          id="native-select-invalid"
          defaultValue=""
          aria-invalid
          aria-describedby="native-select-invalid-error"
        >
          <Options />
        </NativeSelect>
        <FieldError id="native-select-invalid-error">Choose a plan.</FieldError>
      </VStack>
      <Field invalid>
        <FieldLabel>Plan</FieldLabel>
        <NativeSelect defaultValue="">
          <Options />
        </NativeSelect>
        <FieldError>Choose a plan.</FieldError>
      </Field>
    </VStack>
  )
}
