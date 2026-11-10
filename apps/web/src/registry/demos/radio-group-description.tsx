import * as stylex from "@stylexjs/stylex"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@ui/base/field"
import { RadioGroup, RadioGroupItem } from "@ui/base/radio-group"
import { width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  group: { maxWidth: width.sm },
})

const densities = [
  { id: "default", title: "Default", description: "Standard spacing for most use cases." },
  { id: "comfortable", title: "Comfortable", description: "More space between elements." },
  { id: "compact", title: "Compact", description: "Minimal spacing for dense layouts." },
]

export default function RadioGroupDescription() {
  return (
    <RadioGroup defaultValue="comfortable" xstyle={styles.group}>
      {densities.map((density) => (
        <Field key={density.id} orientation="horizontal">
          <RadioGroupItem value={density.id} id={`desc-${density.id}`} />
          <FieldContent>
            <FieldLabel>{density.title}</FieldLabel>
            <FieldDescription>{density.description}</FieldDescription>
          </FieldContent>
        </Field>
      ))}
    </RadioGroup>
  )
}
