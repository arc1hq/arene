import { Heading, type HeadingProps } from "@ui/base/heading"
import { VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./heading.controls"

export default function HeadingPlayground({
  level,
  size,
  weight,
}: PlaygroundValues<typeof controls>) {
  return (
    <VStack gap={3}>
      <Heading
        level={Number(level) as HeadingProps["level"]}
        size={size === "none" ? undefined : size}
        weight={weight}
      >
        Project settings
      </Heading>
      <Text tone="muted">Manage your project and its members.</Text>
    </VStack>
  )
}
