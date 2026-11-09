import { Checkbox } from "@ui/base/checkbox"
import { CheckboxGroup } from "@ui/base/checkbox-group"
import { Field, FieldItem, FieldLabel } from "@ui/base/field"
import { HStack } from "@ui/base/stack"
export default function CheckboxGroupNativeButton() {
  return (
    <Field>
      <FieldLabel nativeLabel={false} render={<div />}>
        Allowed network protocols
      </FieldLabel>
      <CheckboxGroup defaultValue={["https"]}>
        {["http", "https", "ssh"].map((value) => (
          <FieldItem key={value}>
            <HStack gap={2}>
              <Checkbox
                value={value}
                nativeButton
                render={<button aria-label={value.toUpperCase()} />}
              />
              <FieldLabel>{value.toUpperCase()}</FieldLabel>
            </HStack>
          </FieldItem>
        ))}
      </CheckboxGroup>
    </Field>
  )
}
