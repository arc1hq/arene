"use client"

import { createContext, use } from "react"
import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { VStack, type SpacingStep } from "@ui/base/stack"
import { states } from "@ui/theme/states"
import { color, duration, ease, layer, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const primaryHoverBg = `color-mix(in oklab, ${color.primary} 85%, transparent)`
const destructiveHoverBg = `light-dark(color-mix(in oklab, ${color.destructive} 16%, transparent), color-mix(in oklab, ${color.destructive} 28%, transparent))`

const contentPadding = space.s3
const contentBorder = "1px"

type BubbleAlign = keyof typeof aligns
type BubbleVariant = keyof typeof variants

const MessageContext = createContext<{ align: BubbleAlign } | null>(null)

const BubbleContext = createContext<{ variant: BubbleVariant; align: BubbleAlign } | null>(null)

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
    backgroundColor: color.card,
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

const variants = stylex.create({
  default: {
    backgroundColor: { default: color.primary, ":is(a, button):hover": primaryHoverBg },
    color: color.primaryForeground,
  },
  secondary: {
    backgroundColor: { default: color.secondary, ":is(a, button):hover": color.secondaryHoverBg },
    color: color.secondaryForeground,
  },
  outline: {
    "--carbon-border-color": color.border,
    backgroundColor: { default: color.transparent, ":is(a, button):hover": color.itemHighlightBg },
    color: color.foreground,
  },
  ghost: {
    backgroundColor: { default: color.transparent, ":is(a, button):hover": color.itemHighlightBg },
    color: color.foreground,
  },
  destructive: {
    backgroundColor: {
      default: color.buttonDestructiveBg,
      ":is(a, button):hover": destructiveHoverBg,
    },
    color: color.destructive,
  },
})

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
  Overrides & { variant?: BubbleVariant; align?: BubbleAlign }

function Bubble({
  render,
  ref,
  style,
  variant = "default",
  align,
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
    <BubbleContext value={{ variant, align: resolved }}>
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

function BubbleContent({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"div"> & Overrides) {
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
  type BubbleAlign,
  type BubbleVariant,
}
