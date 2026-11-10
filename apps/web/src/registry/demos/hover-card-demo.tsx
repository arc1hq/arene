import { Avatar, AvatarFallback, AvatarImage } from "@ui/base/avatar"
import { Button } from "@ui/base/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ui/base/hover-card"
import { HStack, VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"

export default function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger delay={200} closeDelay={100} render={<Button variant="link" />}>
        @nextjs
      </HoverCardTrigger>
      <HoverCardContent>
        <HStack gap={3}>
          <Avatar>
            <AvatarImage src="https://github.com/vercel.png" alt="@nextjs" />
            <AvatarFallback>NX</AvatarFallback>
          </Avatar>
          <VStack gap={0.5}>
            <Text weight="semibold">@nextjs</Text>
            <span>The React framework, created and maintained by @vercel.</span>
            <Text size="xs" tone="muted">
              Joined December 2021
            </Text>
          </VStack>
        </HStack>
      </HoverCardContent>
    </HoverCard>
  )
}
