import { useState } from "react"
import { Checkbox } from "@ui/base/checkbox"
import { CheckboxGroup } from "@ui/base/checkbox-group"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldItem,
  FieldLabel,
} from "@ui/base/field"
import { Form } from "@ui/base/form"
import { Button } from "@ui/base/button"
import { widths } from "@ui/theme/widths"

export default function CheckboxGroupForm() {
  const [submitted, setSubmitted] = useState<string[] | null>(null)
  return (
    <Form
      xstyle={widths.xs}
      onFormSubmit={(values) => {
        const protocols = values.protocols
        if (Array.isArray(protocols)) {
          setSubmitted(protocols.filter((value) => typeof value === "string"))
        }
      }}
    >
      <FieldGroup>
        <Field
          name="protocols"
          validate={(value) =>
            Array.isArray(value) && value.length > 0 ? null : "Select at least one protocol."
          }
        >
          <FieldLabel nativeLabel={false} render={<div />}>
            Allowed network protocols
          </FieldLabel>
          <FieldDescription>Select one or more protocols.</FieldDescription>
          <CheckboxGroup>
            {["http", "https", "ssh"].map((value) => (
              <FieldItem key={value}>
                <FieldLabel>
                  <Checkbox value={value} />
                  {value.toUpperCase()}
                </FieldLabel>
              </FieldItem>
            ))}
          </CheckboxGroup>
          <FieldError />
        </Field>
        <Button type="submit">Save protocols</Button>
        {submitted && <output>Saved: {submitted.join(", ")}</output>}
      </FieldGroup>
    </Form>
  )
}
