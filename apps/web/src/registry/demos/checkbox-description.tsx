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
        <Label htmlFor="terms-checkbox-desc">Agree to the usage policy</Label>
        <Text size="sm" tone="muted">
          The policy covers how lab data is stored, shared and deleted.
        </Text>
      </VStack>
    </HStack>
  )
}
