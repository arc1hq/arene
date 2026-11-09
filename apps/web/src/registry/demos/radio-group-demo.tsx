import * as stylex from "@stylexjs/stylex"
import { Label } from "@ui/base/label"
import { RadioGroup, RadioGroupItem } from "@ui/base/radio-group"
import { HStack } from "@ui/base/stack"

const styles = stylex.create({
  group: { width: "fit-content" },
})

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="comfortable" xstyle={styles.group}>
      <HStack gap={3} align="center">
        <RadioGroupItem value="default" id="density-default" />
        <Label htmlFor="density-default">Default</Label>
      </HStack>
      <HStack gap={3} align="center">
        <RadioGroupItem value="comfortable" id="density-comfortable" />
        <Label htmlFor="density-comfortable">Comfortable</Label>
      </HStack>
      <HStack gap={3} align="center">
        <RadioGroupItem value="compact" id="density-compact" />
        <Label htmlFor="density-compact">Compact</Label>
      </HStack>
    </RadioGroup>
  )
}
