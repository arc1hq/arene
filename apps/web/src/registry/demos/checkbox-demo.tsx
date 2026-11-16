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
        <Label htmlFor="terms-checkbox">Agree to the usage policy</Label>
      </HStack>
      <HStack gap={2} align="start">
        <Checkbox id="terms-checkbox-2" name="terms-checkbox-2" defaultChecked />
        <VStack gap={1}>
          <Label htmlFor="terms-checkbox-2">Agree to the usage policy</Label>
          <Text size="sm" tone="muted" weight="normal">
            The policy covers how lab data is stored.
          </Text>
        </VStack>
      </HStack>
      <HStack gap={2} align="center">
        <Checkbox id="toggle-checkbox" name="toggle-checkbox" disabled />
        <Label htmlFor="toggle-checkbox" disabled>
          Send weekly summaries
        </Label>
      </HStack>
      <Label>
        <Checkbox name="toggle-checkbox-2" />
        <VStack gap={1}>
          <span>Send weekly summaries</span>
          <Text size="sm" tone="muted" weight="normal">
            A short digest of the week&apos;s runs, sent on Mondays.
          </Text>
        </VStack>
      </Label>
    </VStack>
  )
}
