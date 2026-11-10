import * as stylex from "@stylexjs/stylex"
import { Field, FieldLabel } from "@ui/base/field"
import { RadioGroup, RadioGroupItem } from "@ui/base/radio-group"
import { textStyles } from "@ui/base/text"

const styles = stylex.create({
  group: { width: "fit-content" },
})

export default function RadioGroupDisabled() {
  return (
    <RadioGroup defaultValue="standard" xstyle={styles.group}>
      <Field orientation="horizontal" disabled>
        <RadioGroupItem value="free" id="shipping-free" />
        <FieldLabel xstyle={textStyles.weights.normal}>Free (unavailable)</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem value="standard" id="shipping-standard" />
        <FieldLabel xstyle={textStyles.weights.normal}>Standard</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem value="express" id="shipping-express" />
        <FieldLabel xstyle={textStyles.weights.normal}>Express</FieldLabel>
      </Field>
    </RadioGroup>
  )
}
