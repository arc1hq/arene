/* oxlint-disable jsx-a11y/prefer-tag-over-role */
import { Avatar, AvatarFallback } from "@ui/base/avatar"
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@ui/base/bubble"
import { Marker, MarkerContent } from "@ui/base/marker"
import { Message, MessageAvatar, MessageContent, MessageFooter } from "@ui/base/message"
import { VStack } from "@ui/base/stack"
import { shimmerStyles } from "@ui/lib/shimmer"
import { widths } from "@ui/theme/widths"

export default function MessageDemo() {
  return (
    <VStack gap={6} xstyle={widths.sm}>
      <Message align="end">
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>ME</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble>
            <BubbleContent>Deploying to prod real quick.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>OL</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble variant="secondary">
            <BubbleContent>It&apos;s 4:55 PM. On a Friday.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>ME</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble>
            <BubbleContent>It&apos;s a one-line change.</BubbleContent>
          </Bubble>
        </MessageContent>
        <MessageFooter>Delivered</MessageFooter>
      </Message>
      <Message>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>OL</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <BubbleGroup>
            <Bubble variant="secondary">
              <BubbleContent>It&apos;s always a one-line change.</BubbleContent>
            </Bubble>
            <Bubble variant="secondary">
              <BubbleContent>Alright, let me take a look.</BubbleContent>
              <BubbleReactions role="img" aria-label="Reaction: thumbs up">
                <span>👍</span>
              </BubbleReactions>
            </Bubble>
          </BubbleGroup>
        </MessageContent>
      </Message>
      <Marker role="status">
        <MarkerContent xstyle={shimmerStyles.base}>Oliver is typing...</MarkerContent>
      </Marker>
    </VStack>
  )
}
