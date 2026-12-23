import { Avatar, AvatarFallback, AvatarImage } from "@ui/base/avatar"
import { Button } from "@ui/base/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ui/base/hover-card"
import { HStack, VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./hover-card.controls"

export default function HoverCardPlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <HoverCard>
      <HoverCardTrigger delay={200} closeDelay={100} render={<Button variant="link" />}>
        @arc1hq
      </HoverCardTrigger>
      <HoverCardContent {...props}>
        <HStack gap={3}>
          <Avatar>
            <AvatarImage src="https://github.com/arc1hq.png" alt="@arc1hq" />
            <AvatarFallback>A1</AvatarFallback>
          </Avatar>
          <VStack gap={0.5}>
            <Text weight="semibold">@arc1hq</Text>
            <span>The team behind arene, a React design system on Base UI and StyleX.</span>
            <Text size="xs" tone="muted">
              github.com/arc1hq
            </Text>
          </VStack>
        </HStack>
      </HoverCardContent>
    </HoverCard>
  )
}
