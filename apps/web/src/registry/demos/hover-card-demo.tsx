import * as stylex from "@stylexjs/stylex"
import { Avatar, AvatarFallback, AvatarImage } from "@ui/base/avatar"
import { Button } from "@ui/base/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ui/base/hover-card"
import { HStack, VStack } from "@ui/base/stack"
import { color, leading, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  name: { fontWeight: 600 },
  meta: { fontSize: text.xs, lineHeight: leading.xs, color: color.mutedForeground },
})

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
            <span {...stylex.props(styles.name)}>@nextjs</span>
            <span>The React framework, created and maintained by @vercel.</span>
            <span {...stylex.props(styles.meta)}>Joined December 2021</span>
          </VStack>
        </HStack>
      </HoverCardContent>
    </HoverCard>
  )
}
