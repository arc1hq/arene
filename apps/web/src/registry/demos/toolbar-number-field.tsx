import * as stylex from "@stylexjs/stylex"
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@ui/base/toolbar"
import { NumberField, NumberFieldGroup, NumberFieldToolbarInput } from "@ui/base/number-field"
const styles = stylex.create({ number: { width: "5rem" } })
export default function ToolbarNumberField() {
  return (
    <Toolbar aria-label="Text size">
      <ToolbarButton>Reset</ToolbarButton>
      <ToolbarSeparator />
      <NumberField defaultValue={16} min={8} max={96} xstyle={styles.number}>
        <NumberFieldGroup>
          <NumberFieldToolbarInput aria-label="Font size" />
        </NumberFieldGroup>
      </NumberField>
    </Toolbar>
  )
}
