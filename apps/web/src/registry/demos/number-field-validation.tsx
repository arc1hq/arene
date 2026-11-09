import * as stylex from "@stylexjs/stylex"
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldIncrement,
  NumberFieldDecrement,
} from "@ui/base/number-field"
import { Field, FieldLabel, FieldDescription, FieldError } from "@ui/base/field"
import { useState } from "react"
import { Form } from "@ui/base/form"
import { Button } from "@ui/base/button"

const styles = stylex.create({ field: { width: "12rem" } })
export default function NumberFieldValidation() {
  const [submitted, setSubmitted] = useState(false)
  return (
    <Form onFormSubmit={() => setSubmitted(true)}>
      <Field name="quantity" xstyle={styles.field}>
        <FieldLabel>Order quantity</FieldLabel>
        <NumberField min={1} max={10} required allowOutOfRange>
          <NumberFieldGroup>
            <NumberFieldDecrement />
            <NumberFieldInput />
            <NumberFieldIncrement />
          </NumberFieldGroup>
        </NumberField>
        <FieldDescription>Enter between 1 and 10.</FieldDescription>
        <FieldError />
      </Field>
      <Button type="submit">Submit</Button>
      {submitted && <output>Order submitted.</output>}
    </Form>
  )
}
