"use client"

import { use } from "react"
import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { MessageContext, bubbleStyles, type BubbleAlign } from "@ui/base/bubble"
import { VStack, type SpacingStep } from "@ui/base/stack"
import { color, leading, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    gridTemplateRows: "auto",
    columnGap: space.s2,
    rowGap: space.s1_5,
    width: "100%",
    minWidth: 0,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
  avatar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "end",
    gridRowStart: "1",
    minWidth: space.s8,
  },
  content: {
    gridColumnStart: "1",
    gridRowStart: "1",
    width: "100%",
    overflowWrap: "break-word",
  },
  meta: {
    display: "flex",
    alignItems: "center",
    gap: space.s1,
    gridColumnStart: "1",
    maxWidth: "100%",
    minWidth: 0,
    color: color.mutedForeground,
    fontSize: text.xs,
    lineHeight: leading.xs,
    fontWeight: 500,
  },
  header: { gridRowStart: "span 1", gridRowEnd: "1" },
  footer: { gridRowStart: "2" },
})

const aligns = stylex.create({
  start: {},
  end: { justifyItems: "end" },
})

const avatarSides = stylex.create({
  start: { gridColumnStart: "span 1", gridColumnEnd: "1" },
  end: { gridColumnStart: "2" },
})

const messageStyles = {
  base: styles.root,
  aligns,
  avatar: styles.avatar,
  avatarSides,
  content: styles.content,
  header: [styles.meta, bubbleStyles.textInset, styles.header],
  footer: [styles.meta, bubbleStyles.textInset, styles.footer],
}

type Overrides = { xstyle?: StyleXStyles; className?: string }

type MessageGroupProps = useRender.ComponentProps<"div"> & Overrides & { gap?: SpacingStep }

function MessageGroup({ gap = 1, ...props }: MessageGroupProps) {
  return <VStack data-slot="message-group" gap={gap} {...props} />
}

type MessageProps = useRender.ComponentProps<"div"> & Overrides & { align?: BubbleAlign }

function Message({
  render,
  ref,
  style,
  align = "start",
  xstyle,
  className,
  ...props
}: MessageProps) {
  const sx = stylex.props(styles.root, aligns[align], xstyle)

  return (
    <MessageContext value={{ align }}>
      {useRender({
        defaultTagName: "div",
        render,
        ref,
        props: {
          "data-slot": "message",
          "data-align": align,
          ...sx,
          ...props,
          className: clsx(sx.className, className),
          style: { ...sx.style, ...style },
        },
      })}
    </MessageContext>
  )
}

function MessageAvatar({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"div"> & Overrides) {
  const align = use(MessageContext)?.align ?? "start"
  const sx = stylex.props(styles.avatar, avatarSides[align], xstyle)

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "message-avatar",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type MessageContentProps = useRender.ComponentProps<"div"> & Overrides & { gap?: SpacingStep }

function MessageContent({ gap = 1.5, xstyle, ...props }: MessageContentProps) {
  const align = use(MessageContext)?.align
  return (
    <VStack
      data-slot="message-content"
      gap={gap}
      align={align === "end" ? "end" : undefined}
      xstyle={[styles.content, xstyle]}
      {...props}
    />
  )
}

function MessageHeader({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"div"> & Overrides) {
  const sx = stylex.props(styles.meta, bubbleStyles.textInset, styles.header, xstyle)

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "message-header",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function MessageFooter({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"div"> & Overrides) {
  const sx = stylex.props(styles.meta, bubbleStyles.textInset, styles.footer, xstyle)

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "message-footer",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

export {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
  messageStyles,
  type MessageContentProps,
  type MessageGroupProps,
  type MessageProps,
}
