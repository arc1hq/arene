import { Checkbox } from "@ui/base/checkbox"
import { CheckboxGroup } from "@ui/base/checkbox-group"
import { Field, FieldItem, FieldLabel } from "@ui/base/field"
export default function CheckboxGroupDemo() {
  return (
    <Field>
      <FieldLabel nativeLabel={false} render={<div />}>
        Apples
      </FieldLabel>
      <CheckboxGroup defaultValue={["fuji"]}>
        {[
          ["fuji", "Fuji"],
          ["gala", "Gala"],
          ["granny-smith", "Granny Smith"],
        ].map(([value, label]) => (
          <FieldItem key={value}>
            <FieldLabel>
              <Checkbox value={value} />
              {label}
            </FieldLabel>
          </FieldItem>
        ))}
      </CheckboxGroup>
    </Field>
  )
}
