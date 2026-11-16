import * as stylex from "@stylexjs/stylex"
import { Checkbox } from "@ui/base/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@ui/base/field"
import { FieldsetLegend, Fieldset } from "@ui/base/fieldset"
import { width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  group: { maxWidth: width.xs },
})

const items = [
  { id: "raw-data", label: "Raw data" },
  { id: "plots", label: "Plots" },
  { id: "lab-notes", label: "Lab notes" },
  { id: "instrument-logs", label: "Instrument logs" },
]

export default function FieldCheckbox() {
  return (
    <FieldGroup xstyle={styles.group}>
      <Fieldset>
        <FieldsetLegend variant="label">Include in the export</FieldsetLegend>
        <FieldDescription>Choose what goes into the exported notebook.</FieldDescription>
        <FieldGroup gap={3}>
          {items.map((item) => (
            <Field key={item.id} orientation="horizontal">
              <Checkbox id={`export-${item.id}`} />
              <FieldLabel>{item.label}</FieldLabel>
            </Field>
          ))}
        </FieldGroup>
      </Fieldset>
      <FieldSeparator />
      <Field orientation="horizontal">
        <Checkbox id="export-archive" defaultChecked />
        <FieldContent>
          <FieldLabel>Keep a copy in the archive</FieldLabel>
          <FieldDescription>
            Each export is also saved to the lab archive, where the whole team can open it later.
          </FieldDescription>
        </FieldContent>
      </Field>
    </FieldGroup>
  )
}
