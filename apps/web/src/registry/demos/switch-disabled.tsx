import * as stylex from "@stylexjs/stylex"
import { Field, FieldGroup, FieldLabel } from "@ui/base/field"
import { Switch } from "@ui/base/switch"
import { textStyles } from "@ui/base/text"

const styles = stylex.create({
  group: { width: "fit-content" },
})

export default function SwitchDisabled() {
  return (
    <FieldGroup gap={3} xstyle={styles.group}>
      <Field orientation="horizontal" disabled>
        <Switch id="switch-disabled-off" />
        <FieldLabel xstyle={textStyles.weights.normal}>Off</FieldLabel>
      </Field>
      <Field orientation="horizontal" disabled>
        <Switch id="switch-disabled-on" defaultChecked />
        <FieldLabel xstyle={textStyles.weights.normal}>On</FieldLabel>
      </Field>
    </FieldGroup>
  )
}
