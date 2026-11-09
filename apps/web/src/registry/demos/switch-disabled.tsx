import * as stylex from "@stylexjs/stylex"
import { Field, FieldGroup, FieldLabel } from "@ui/base/field"
import { Switch } from "@ui/base/switch"

const styles = stylex.create({
  group: { width: "fit-content" },
  label: { fontWeight: 400 },
})

export default function SwitchDisabled() {
  return (
    <FieldGroup gap={3} xstyle={styles.group}>
      <Field orientation="horizontal" disabled>
        <Switch id="switch-disabled-off" />
        <FieldLabel xstyle={styles.label}>Off</FieldLabel>
      </Field>
      <Field orientation="horizontal" disabled>
        <Switch id="switch-disabled-on" defaultChecked />
        <FieldLabel xstyle={styles.label}>On</FieldLabel>
      </Field>
    </FieldGroup>
  )
}
