import { Checkbox } from "@ui/base/checkbox"
import { CheckboxGroup } from "@ui/base/checkbox-group"
import { Field, FieldError, FieldItem, FieldLabel } from "@ui/base/field"
import { HStack, VStack } from "@ui/base/stack"
export default function CheckboxGroupDisabled() {
  return (
    <VStack gap={6}>
      {(["disabled", "invalid", "disabled-invalid"] as const).map((state) => (
        <Field
          key={state}
          disabled={state.includes("disabled")}
          invalid={state.includes("invalid")}
        >
          <FieldLabel nativeLabel={false} render={<div />}>
            {state}
          </FieldLabel>
          <CheckboxGroup defaultValue={["email"]}>
            <FieldItem>
              <HStack gap={2}>
                <Checkbox value="email" nativeButton render={<button aria-label="Email" />} />
                <FieldLabel>Email</FieldLabel>
              </HStack>
            </FieldItem>
            <FieldItem>
              <HStack gap={2}>
                <Checkbox value="sms" nativeButton render={<button aria-label="SMS" />} />
                <FieldLabel>SMS</FieldLabel>
              </HStack>
            </FieldItem>
          </CheckboxGroup>
          {state.includes("invalid") && <FieldError>Select a notification method.</FieldError>}
        </Field>
      ))}
    </VStack>
  )
}
