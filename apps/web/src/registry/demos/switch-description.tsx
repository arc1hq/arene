import * as stylex from "@stylexjs/stylex"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@ui/base/field"
import { Switch } from "@ui/base/switch"
import { width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  field: { maxWidth: width.sm },
})

export default function SwitchDescription() {
  return (
    <Field orientation="horizontal" xstyle={styles.field}>
      <FieldContent>
        <FieldLabel>Sync across devices</FieldLabel>
        <FieldDescription>
          Focus mode follows you to every device you are signed in on.
        </FieldDescription>
      </FieldContent>
      <Switch id="switch-focus-mode" />
    </Field>
  )
}
