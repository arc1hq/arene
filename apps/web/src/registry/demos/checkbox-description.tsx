import * as stylex from "@stylexjs/stylex"
import { Checkbox } from "@ui/base/checkbox"
import { Label } from "@ui/base/label"
import { HStack, VStack } from "@ui/base/stack"
import { color, leading, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  field: { width: "100%", maxWidth: "18rem" },
  description: { color: color.mutedForeground, fontSize: text.sm, lineHeight: leading.sm },
})

export default function CheckboxDescription() {
  return (
    <HStack gap={2} align="start" xstyle={styles.field}>
      <Checkbox id="terms-checkbox-desc" name="terms-checkbox-desc" defaultChecked />
      <VStack gap={1}>
        <Label htmlFor="terms-checkbox-desc">Accept terms and conditions</Label>
        <span {...stylex.props(styles.description)}>
          By clicking this checkbox, you agree to the terms and conditions.
        </span>
      </VStack>
    </HStack>
  )
}
