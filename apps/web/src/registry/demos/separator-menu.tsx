import { Separator } from "@ui/base/separator"
import { HStack, VStack } from "@ui/base/stack"
import { Text, textStyles } from "@ui/base/text"

export default function SeparatorMenu() {
  return (
    <HStack gap={4} align="center" xstyle={textStyles.sizes.sm}>
      <VStack gap={1}>
        <Text weight="medium">Settings</Text>
        <Text size="xs" tone="muted">
          Manage preferences
        </Text>
      </VStack>
      <Separator orientation="vertical" />
      <VStack gap={1}>
        <Text weight="medium">Account</Text>
        <Text size="xs" tone="muted">
          Profile & security
        </Text>
      </VStack>
      <Separator orientation="vertical" />
      <VStack gap={1}>
        <Text weight="medium">Help</Text>
        <Text size="xs" tone="muted">
          Support & docs
        </Text>
      </VStack>
    </HStack>
  )
}
