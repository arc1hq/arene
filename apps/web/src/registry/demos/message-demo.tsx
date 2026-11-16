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
            <BubbleContent>I&apos;m merging the parser fix now.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>GH</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble variant="secondary">
            <BubbleContent>Did the fuzz tests run on it?</BubbleContent>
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
            <BubbleContent>For an hour, with no failures.</BubbleContent>
          </Bubble>
        </MessageContent>
        <MessageFooter>Delivered</MessageFooter>
      </Message>
      <Message>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>GH</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <BubbleGroup>
            <Bubble variant="secondary">
              <BubbleContent>Good. An hour is enough for this one.</BubbleContent>
            </Bubble>
            <Bubble variant="secondary">
              <BubbleContent>Merge it, and I&apos;ll watch the nightly run.</BubbleContent>
              <BubbleReactions role="img" aria-label="Reaction: thumbs up">
                <span>👍</span>
              </BubbleReactions>
            </Bubble>
          </BubbleGroup>
        </MessageContent>
      </Message>
      <Marker role="status">
        <MarkerContent xstyle={shimmerStyles.base}>Grace is typing...</MarkerContent>
      </Marker>
    </VStack>
  )
}
