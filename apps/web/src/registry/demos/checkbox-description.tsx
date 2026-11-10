import * as stylex from "@stylexjs/stylex"
import { Checkbox } from "@ui/base/checkbox"
import { Label } from "@ui/base/label"
import { HStack, VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"

const styles = stylex.create({
  field: { width: "100%", maxWidth: "18rem" },
})

export default function CheckboxDescription() {
  return (
    <HStack gap={2} align="start" xstyle={styles.field}>
      <Checkbox id="terms-checkbox-desc" name="terms-checkbox-desc" defaultChecked />
      <VStack gap={1}>
        <Label htmlFor="terms-checkbox-desc">Accept terms and conditions</Label>
        <Text size="sm" tone="muted">
          By clicking this checkbox, you agree to the terms and conditions.
        </Text>
      </VStack>
    </HStack>
  )
}
