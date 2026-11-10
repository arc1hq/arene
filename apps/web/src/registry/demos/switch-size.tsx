import * as stylex from "@stylexjs/stylex"
import { Field, FieldGroup, FieldLabel } from "@ui/base/field"
import { Switch } from "@ui/base/switch"
import { textStyles } from "@ui/base/text"

const styles = stylex.create({
  group: { width: "fit-content" },
})

export default function SwitchSize() {
  return (
    <FieldGroup gap={3} xstyle={styles.group}>
      <Field orientation="horizontal">
        <Switch id="switch-size-sm" size="sm" defaultChecked />
        <FieldLabel xstyle={textStyles.weights.normal}>Small</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Switch id="switch-size-default" size="default" defaultChecked />
        <FieldLabel xstyle={textStyles.weights.normal}>Default</FieldLabel>
      </Field>
    </FieldGroup>
  )
}
