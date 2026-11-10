import { Checkbox } from "@ui/base/checkbox"
import { Label } from "@ui/base/label"
import { HStack, VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { widths } from "@ui/theme/widths"

export default function CheckboxDemo() {
  return (
    <VStack gap={6} xstyle={widths.sm}>
      <HStack gap={2} align="center">
        <Checkbox id="terms-checkbox" name="terms-checkbox" />
        <Label htmlFor="terms-checkbox">Accept terms and conditions</Label>
      </HStack>
      <HStack gap={2} align="start">
        <Checkbox id="terms-checkbox-2" name="terms-checkbox-2" defaultChecked />
        <VStack gap={1}>
          <Label htmlFor="terms-checkbox-2">Accept terms and conditions</Label>
          <Text size="sm" tone="muted" weight="normal">
            By clicking this checkbox, you agree to the terms.
          </Text>
        </VStack>
      </HStack>
      <HStack gap={2} align="center">
        <Checkbox id="toggle-checkbox" name="toggle-checkbox" disabled />
        <Label htmlFor="toggle-checkbox" disabled>
          Enable notifications
        </Label>
      </HStack>
      <Label>
        <Checkbox name="toggle-checkbox-2" />
        <VStack gap={1}>
          <span>Enable notifications</span>
          <Text size="sm" tone="muted" weight="normal">
            You can enable or disable notifications at any time.
          </Text>
        </VStack>
      </Label>
    </VStack>
  )
}
