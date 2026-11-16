import { Avatar, AvatarFallback, AvatarImage } from "@ui/base/avatar"
import { Button } from "@ui/base/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ui/base/hover-card"
import { HStack, VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"

export default function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger delay={200} closeDelay={100} render={<Button variant="link" />}>
        @arc1hq
      </HoverCardTrigger>
      <HoverCardContent>
        <HStack gap={3}>
          <Avatar>
            <AvatarImage src="https://github.com/arc1hq.png" alt="@arc1hq" />
            <AvatarFallback>A1</AvatarFallback>
          </Avatar>
          <VStack gap={0.5}>
            <Text weight="semibold">@arc1hq</Text>
            <span>The team behind carbon, a React design system on Base UI and StyleX.</span>
            <Text size="xs" tone="muted">
              github.com/arc1hq
            </Text>
          </VStack>
        </HStack>
      </HoverCardContent>
    </HoverCard>
  )
}
