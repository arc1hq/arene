"use client"

import { useEffect, useState, type ComponentProps } from "react"
import * as stylex from "@stylexjs/stylex"
import { Bubble, BubbleContent } from "@ui/base/bubble"
import { Button } from "@ui/base/button"
import { Message, MessageContent, MessageFooter } from "@ui/base/message"
import { Text } from "@ui/base/text"
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui/base/tooltip"
import { VStack } from "@ui/base/stack"
import { color } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"
import { ArrowClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowClockwise"
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check"
import { CopyIcon } from "@phosphor-icons/react/dist/csr/Copy"
import { ThumbsDownIcon } from "@phosphor-icons/react/dist/csr/ThumbsDown"
import { ThumbsUpIcon } from "@phosphor-icons/react/dist/csr/ThumbsUp"

const styles = stylex.create({
  failed: { color: color.destructiveInk },
})

const reply = "The checksum fails because the cached copy of the archive is stale."

function MessageAction({ label, ...props }: ComponentProps<typeof Button> & { label: string }) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<Button variant="ghost" size="icon-sm" aria-label={label} {...props} />}
      />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

export default function MessageActions() {
  const [copied, setCopied] = useState(false)
  const [feedback, setFeedback] = useState<"like" | "dislike" | null>(null)

  useEffect(() => {
    if (!copied) return
    const timeout = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timeout)
  }, [copied])

  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Message>
        <MessageContent>
          <Bubble variant="secondary">
            <BubbleContent>{reply}</BubbleContent>
          </Bubble>
        </MessageContent>
        <MessageFooter>
          <MessageAction
            label={copied ? "Copied" : "Copy"}
            onClick={() => {
              void navigator.clipboard?.writeText(reply)
              setCopied(true)
            }}
          >
            {copied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
          </MessageAction>
          <MessageAction
            label="Good response"
            aria-pressed={feedback === "like"}
            onClick={() => setFeedback(feedback === "like" ? null : "like")}
          >
            <ThumbsUpIcon aria-hidden="true" weight={feedback === "like" ? "fill" : "regular"} />
          </MessageAction>
          <MessageAction
            label="Bad response"
            aria-pressed={feedback === "dislike"}
            onClick={() => setFeedback(feedback === "dislike" ? null : "dislike")}
          >
            <ThumbsDownIcon
              aria-hidden="true"
              weight={feedback === "dislike" ? "fill" : "regular"}
            />
          </MessageAction>
        </MessageFooter>
      </Message>
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>I&apos;ll clear the cache and run it again.</BubbleContent>
          </Bubble>
        </MessageContent>
        <MessageFooter>
          <Text weight="normal" xstyle={styles.failed}>
            Failed to send
          </Text>
          <MessageAction label="Retry">
            <ArrowClockwiseIcon aria-hidden="true" />
          </MessageAction>
        </MessageFooter>
      </Message>
    </VStack>
  )
}
