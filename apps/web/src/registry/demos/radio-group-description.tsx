import * as stylex from "@stylexjs/stylex"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@ui/base/field"
import { RadioGroup, RadioGroupItem } from "@ui/base/radio-group"
import { width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  group: { maxWidth: width.sm },
})

const scales = [
  { id: "celsius", title: "Celsius", description: "Water freezes at 0 and boils at 100." },
  { id: "kelvin", title: "Kelvin", description: "Starts at absolute zero, so never negative." },
  { id: "fahrenheit", title: "Fahrenheit", description: "Water freezes at 32 and boils at 212." },
]

export default function RadioGroupDescription() {
  return (
    <RadioGroup defaultValue="kelvin" xstyle={styles.group}>
      {scales.map((scale) => (
        <Field key={scale.id} orientation="horizontal">
          <RadioGroupItem value={scale.id} id={`desc-${scale.id}`} />
          <FieldContent>
            <FieldLabel>{scale.title}</FieldLabel>
            <FieldDescription>{scale.description}</FieldDescription>
          </FieldContent>
        </Field>
      ))}
    </RadioGroup>
  )
}
