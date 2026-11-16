import { Separator } from "@ui/base/separator"
import { HStack, VStack } from "@ui/base/stack"
import { Text, textStyles } from "@ui/base/text"

export default function SeparatorMenu() {
  return (
    <HStack gap={4} align="center" xstyle={textStyles.sizes.sm}>
      <VStack gap={1}>
        <Text weight="medium">Builds</Text>
        <Text size="xs" tone="muted">
          Runs and logs
        </Text>
      </VStack>
      <Separator orientation="vertical" />
      <VStack gap={1}>
        <Text weight="medium">Members</Text>
        <Text size="xs" tone="muted">
          People and roles
        </Text>
      </VStack>
      <Separator orientation="vertical" />
      <VStack gap={1}>
        <Text weight="medium">Docs</Text>
        <Text size="xs" tone="muted">
          Guides and API
        </Text>
      </VStack>
    </HStack>
  )
}
