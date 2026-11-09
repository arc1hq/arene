import { useState } from "react"
import { Checkbox } from "@ui/base/checkbox"
import { CheckboxGroup } from "@ui/base/checkbox-group"
import { Field, FieldDescription, FieldItem, FieldLabel } from "@ui/base/field"
import { HStack } from "@ui/base/stack"
export default function CheckboxGroupControlled() {
  const [value, setValue] = useState(["email"])
  return (
    <Field>
      <FieldLabel nativeLabel={false} render={<div />}>
        Notifications
      </FieldLabel>
      <CheckboxGroup value={value} onValueChange={setValue}>
        {["email", "sms", "push"].map((option) => (
          <FieldItem key={option} disabled={option === "push"}>
            <HStack gap={2}>
              <Checkbox value={option} nativeButton render={<button aria-label={option} />} />
              <FieldLabel>{option}</FieldLabel>
            </HStack>
          </FieldItem>
        ))}
      </CheckboxGroup>
      <FieldDescription>Selected: {value.join(", ") || "none"}</FieldDescription>
    </Field>
  )
}
