"use client"

import { createContext, use } from "react"
import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { VStack, type SpacingStep } from "@ui/base/stack"
import { states, status } from "@ui/theme/states"
import { color, duration, ease, layer, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const primaryHoverBg = `color-mix(in oklab, ${color.primary} 85%, transparent)`

const contentPadding = space.s3
const contentBorder = "1px"

type BubbleAlign = keyof typeof aligns
type BubbleVariant = keyof typeof variants

const MessageContext = createContext<{ align: BubbleAlign } | null>(null)

type BubbleLabels = { destructive: string }

const defaultBubbleLabels: BubbleLabels = { destructive: "Error:" }

const BubbleContext = createContext<{
  variant: BubbleVariant
  align: BubbleAlign
  labels: BubbleLabels
} | null>(null)

const styles = stylex.create({
  root: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: space.s1,
    width: "fit-content",
    minWidth: 0,
    maxWidth: "80%",
  },
  fullWidth: { maxWidth: "100%" },
  content: {
    width: "fit-content",
    maxWidth: "100%",
    minWidth: 0,
    overflow: "hidden",
    overflowWrap: "break-word",
    paddingInline: contentPadding,
    paddingBlock: space.s2,
    borderRadius: radius.xl2,
    borderWidth: contentBorder,
    borderStyle: "solid",
    "--arene-border-color": color.transparent,
    backgroundClip: "padding-box",
    fontSize: text.sm,
    lineHeight: leading.sm,
    textAlign: "start",
    textDecorationLine: "none",
    transitionProperty: "color, background-color, border-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  reactions: {
    position: "absolute",
    zIndex: layer.raised,
    display: "flex",
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    gap: space.s1,
    width: "fit-content",
    paddingInline: space.s1,
    paddingBlock: space.s0_5,
    borderRadius: radius.full,
    backgroundColor: color.surfaceContainer,
    boxShadow: `0 0 0 1px ${color.border}`,
    color: color.foreground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    whiteSpace: "nowrap",
  },
  textInset: { paddingInline: `calc(${contentPadding} + ${contentBorder})` },
})

const aligns = stylex.create({
  start: { alignSelf: "flex-start" },
  end: { alignSelf: "flex-end" },
})

const tones = stylex.create({
  default: {
    backgroundColor: { default: color.primary, ":is(a, button):hover": primaryHoverBg },
    color: color.primaryForeground,
  },
  secondary: {
    backgroundColor: { default: color.secondary, ":is(a, button):hover": color.secondaryHoverBg },
    color: color.secondaryForeground,
  },
  outline: {
    "--arene-border-color": color.border,
    backgroundColor: { default: color.transparent, ":is(a, button):hover": color.itemHighlightBg },
    color: color.foreground,
  },
  ghost: {
    backgroundColor: { default: color.transparent, ":is(a, button):hover": color.itemHighlightBg },
    color: color.foreground,
  },
})

const variants = {
  default: tones.default,
  secondary: tones.secondary,
  outline: tones.outline,
  ghost: tones.ghost,
  destructive: status.destructive,
}

const reactionSides = stylex.create({
  top: { insetBlockStart: 0, transform: "translateY(-75%)" },
  bottom: { insetBlockEnd: 0, transform: "translateY(75%)" },
})

const reactionAligns = stylex.create({
  start: { insetInlineStart: space.s3 },
  end: { insetInlineEnd: space.s3 },
})

const bubbleStyles = {
  base: styles.root,
  aligns,
  fullWidth: styles.fullWidth,
  content: [styles.content, states.focusRing],
  variants,
  reactions: styles.reactions,
  reactionSides,
  reactionAligns,
  textInset: styles.textInset,
}

type Overrides = { xstyle?: StyleXStyles; className?: string }

type BubbleGroupProps = useRender.ComponentProps<"div"> & Overrides & { gap?: SpacingStep }

function BubbleGroup({ gap = 1, ...props }: BubbleGroupProps) {
  return <VStack data-slot="bubble-group" gap={gap} {...props} />
}

type BubbleProps = useRender.ComponentProps<"div"> &
  Overrides & { variant?: BubbleVariant; align?: BubbleAlign; labels?: Partial<BubbleLabels> }

function Bubble({
  render,
  ref,
  style,
  variant = "default",
  align,
  labels,
  xstyle,
  className,
  ...props
}: BubbleProps) {
  const message = use(MessageContext)
  const resolved = align ?? message?.align ?? "start"
  const sx = stylex.props(
    styles.root,
    aligns[resolved],
    variant === "ghost" && styles.fullWidth,
    xstyle,
  )

  return (
    <BubbleContext
      value={{ variant, align: resolved, labels: { ...defaultBubbleLabels, ...labels } }}
    >
      {useRender({
        defaultTagName: "div",
        render,
        ref,
        props: {
          "data-slot": "bubble",
          "data-variant": variant,
          "data-align": resolved,
          ...sx,
          ...props,
          className: clsx(sx.className, className),
          style: { ...sx.style, ...style },
        },
      })}
    </BubbleContext>
  )
}

type BubbleContentProps = useRender.ComponentProps<"div"> & Overrides

function BubbleContent({
  render,
  ref,
  style,
  xstyle,
  className,
  children,
  ...props
}: BubbleContentProps) {
  const bubble = use(BubbleContext)
  const sx = stylex.props(
    styles.content,
    states.focusRing,
    variants[bubble?.variant ?? "default"],
    aligns[bubble?.align ?? "start"],
    xstyle,
  )

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "bubble-content",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
      children:
        bubble?.variant === "destructive" ? (
          <>
            <span {...stylex.props(states.srOnly)}>{bubble.labels.destructive} </span>
            {children}
          </>
        ) : (
          children
        ),
    },
  })
}

type BubbleReactionsProps = useRender.ComponentProps<"div"> &
  Overrides & { side?: keyof typeof reactionSides; align?: keyof typeof reactionAligns }

function BubbleReactions({
  render,
  ref,
  style,
  side = "bottom",
  align = "end",
  xstyle,
  className,
  ...props
}: BubbleReactionsProps) {
  const sx = stylex.props(styles.reactions, reactionSides[side], reactionAligns[align], xstyle)

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "bubble-reactions",
      "data-side": side,
      "data-align": align,
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

export {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
  MessageContext,
  bubbleStyles,
  defaultBubbleLabels,
  type BubbleAlign,
  type BubbleContentProps,
  type BubbleGroupProps,
  type BubbleLabels,
  type BubbleProps,
  type BubbleReactionsProps,
  type BubbleVariant,
}
