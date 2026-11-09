import * as stylex from "@stylexjs/stylex"
import { Field, FieldGroup, FieldLabel } from "@ui/base/field"
import { Switch } from "@ui/base/switch"

const styles = stylex.create({
  group: { width: "fit-content" },
  label: { fontWeight: 400 },
})

export default function SwitchSize() {
  return (
    <FieldGroup gap={3} xstyle={styles.group}>
      <Field orientation="horizontal">
        <Switch id="switch-size-sm" size="sm" defaultChecked />
        <FieldLabel xstyle={styles.label}>Small</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Switch id="switch-size-default" size="default" defaultChecked />
        <FieldLabel xstyle={styles.label}>Default</FieldLabel>
      </Field>
    </FieldGroup>
  )
}
