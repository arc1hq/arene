"use client"

import type { ComponentProps } from "react"
import { createContext, use } from "react"
import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { Button } from "@ui/base/button"
import { shimmerStyles } from "@ui/lib/shimmer"
import { states } from "@ui/theme/states"
import { color, duration, ease, layer, leading, radius, space, text } from "@ui/theme/tokens.stylex"

type AttachmentState = keyof typeof stateVariants

type AttachmentSize = keyof typeof sizes

type AttachmentOrientation = keyof typeof orientations

type AttachmentMediaVariant = "icon" | "image"

const AttachmentContext = createContext<{
  state: AttachmentState
  orientation: AttachmentOrientation
}>({ state: "done", orientation: "horizontal" })

const destructiveEdge = `color-mix(in oklab, ${color.destructive} 30%, transparent)`

const inProgress = (state: AttachmentState) => state === "uploading" || state === "processing"

const styles = stylex.create({
  root: {
    position: "relative",
    isolation: "isolate",
    display: "flex",
    flexShrink: 0,
    minWidth: 0,
    maxWidth: "100%",
    "--carbon-attachment-inset": space.s2,
    "--carbon-attachment-gap": space.s2,
    "--carbon-attachment-radius": radius.xl,
    "--carbon-attachment-media-size": space.s10,
    "--carbon-attachment-icon-size": space.s4,
    gap: "var(--carbon-attachment-gap)",
    padding: "var(--carbon-attachment-inset)",
    borderRadius: "var(--carbon-attachment-radius)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color.border,
    backgroundColor: color.card,
    color: color.cardForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    scrollSnapAlign: "start",
    transitionProperty: "border-color, background-color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  media: {
    display: "flex",
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    width: "var(--carbon-attachment-media-size)",
    aspectRatio: "1 / 1",
    overflow: "hidden",
    borderRadius: "calc(var(--carbon-attachment-radius) - var(--carbon-attachment-inset))",
    backgroundColor: color.muted,
    color: color.foreground,
    "--carbon-icon-size": "var(--carbon-attachment-icon-size)",
    transitionProperty: "opacity, background-color, color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  mediaVertical: {
    width: "100%",
    minWidth: "calc(6rem - 2 * var(--carbon-attachment-inset))",
    "--carbon-icon-size": space.s6,
  },
  mediaError: {
    backgroundColor: `color-mix(in oklab, ${color.destructive} 10%, transparent)`,
    color: color.destructive,
  },
  mediaDimmed: { opacity: 0.6 },
  content: {
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: "0%",
    rowGap: space.s0_5,
    minWidth: 0,
    maxWidth: "100%",
    paddingInline: space.s0_5,
  },
  contentVertical: {
    flexGrow: 0,
    flexBasis: "auto",
    width: "calc(7.5rem - 2 * var(--carbon-attachment-inset))",
    paddingInline: space.s1,
  },
  title: {
    display: "block",
    minWidth: 0,
    maxWidth: "100%",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontWeight: 500,
  },
  description: {
    display: "block",
    minWidth: 0,
    maxWidth: "100%",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    color: color.mutedForeground,
    fontSize: text.xs,
    lineHeight: leading.xs,
  },
  descriptionError: {
    color: `color-mix(in oklab, ${color.destructive} 80%, transparent)`,
  },
  actions: {
    position: "relative",
    zIndex: layer.raised,
    display: "flex",
    flexShrink: 0,
    alignItems: "center",
    gap: space.s1,
  },
  actionsVertical: {
    position: "absolute",
    insetBlockStart: `calc(var(--carbon-attachment-inset) + ${space.s1})`,
    insetInlineEnd: `calc(var(--carbon-attachment-inset) + ${space.s1})`,
  },
  trigger: {
    position: "absolute",
    inset: -1,
    borderRadius: "inherit",
    backgroundColor: { default: null, ":hover": color.itemHighlightBg },
    transitionProperty: "background-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },

  group: {
    display: "flex",
    minWidth: 0,
    gap: space.s3,
    padding: space.s1,
    overflowX: "auto",
    overscrollBehaviorX: "contain",
    scrollSnapType: "x mandatory",
    scrollPaddingInlineStart: space.s1,
    scrollPaddingInlineEnd: space.s1,
  },
})

const stateVariants = stylex.create({
  idle: { borderStyle: "dashed" },
  uploading: {},
  processing: {},
  error: {
    borderColor: destructiveEdge,
    backgroundColor: `color-mix(in oklab, ${color.destructive} 6%, ${color.card})`,
  },
  done: {},
})

const orientations = stylex.create({
  horizontal: {
    flexWrap: "wrap",
    alignItems: "center",
    width: "fit-content",
    minWidth: "10rem",
  },
  vertical: {
    flexDirection: "column",
    width: "min-content",
  },
})

const sizes = stylex.create({
  default: {},
  sm: {
    "--carbon-attachment-inset": space.s1_5,
    "--carbon-attachment-gap": space.s2_5,
    "--carbon-attachment-media-size": space.s8,
    fontSize: text.xs,
    lineHeight: leading.xs,
  },
  xs: {
    "--carbon-attachment-inset": space.s1,
    "--carbon-attachment-gap": space.s1_5,
    "--carbon-attachment-radius": radius.lg,
    "--carbon-attachment-media-size": space.s7,
    "--carbon-attachment-icon-size": space.s3_5,
    fontSize: text.xs,
    lineHeight: leading.xs,
  },
})

const attachmentStyles = {
  base: styles.root,
  orientations,
  sizes,
  states: stateVariants,
  media: styles.media,
  mediaVertical: styles.mediaVertical,
  mediaError: styles.mediaError,
  mediaDimmed: styles.mediaDimmed,
  content: styles.content,
  contentVertical: styles.contentVertical,
  title: styles.title,
  description: styles.description,
  descriptionError: styles.descriptionError,
  actions: styles.actions,
  actionsVertical: styles.actionsVertical,
  trigger: [styles.trigger, states.rowFocusRing],
  group: styles.group,
}

type Overrides = { xstyle?: StyleXStyles; className?: string }

type AttachmentProps = useRender.ComponentProps<"div", { state: AttachmentState }> &
  Overrides & {
    state?: AttachmentState
    size?: AttachmentSize
    orientation?: AttachmentOrientation
  }

function Attachment({
  render,
  ref,
  style,
  state = "done",
  size = "default",
  orientation = "horizontal",
  xstyle,
  className,
  ...props
}: AttachmentProps) {
  const sx = stylex.props(
    styles.root,
    orientations[orientation],
    sizes[size],
    stateVariants[state],
    xstyle,
  )

  return (
    <AttachmentContext value={{ state, orientation }}>
      {useRender({
        defaultTagName: "div",
        render,
        ref,
        state: { state },
        props: {
          "data-slot": "attachment",
          "data-size": size,
          "data-orientation": orientation,
          ...sx,
          ...props,
          className: clsx(sx.className, className),
          style: { ...sx.style, ...style },
        },
      })}
    </AttachmentContext>
  )
}

type DivProps = useRender.ComponentProps<"div"> & Overrides

type SpanProps = useRender.ComponentProps<"span"> & Overrides

function AttachmentMedia({
  render,
  ref,
  style,
  variant = "icon",
  xstyle,
  className,
  ...props
}: DivProps & { variant?: AttachmentMediaVariant }) {
  const { state, orientation } = use(AttachmentContext)
  const sx = stylex.props(
    styles.media,
    orientation === "vertical" && styles.mediaVertical,
    state === "error" && styles.mediaError,
    variant === "image" && (inProgress(state) || state === "error") && styles.mediaDimmed,
    xstyle,
  )

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "attachment-media",
      "data-variant": variant,
      ...sx,
      ...props,
      className: clsx("carbon-icons", sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function AttachmentContent({ render, ref, style, xstyle, className, ...props }: DivProps) {
  const { orientation } = use(AttachmentContext)
  const sx = stylex.props(
    styles.content,
    orientation === "vertical" && styles.contentVertical,
    xstyle,
  )

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "attachment-content",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function AttachmentTitle({ render, ref, style, xstyle, className, ...props }: SpanProps) {
  const { state } = use(AttachmentContext)
  const sx = stylex.props(styles.title, inProgress(state) && shimmerStyles.base, xstyle)

  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      "data-slot": "attachment-title",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function AttachmentDescription({ render, ref, style, xstyle, className, ...props }: SpanProps) {
  const { state } = use(AttachmentContext)
  const sx = stylex.props(styles.description, state === "error" && styles.descriptionError, xstyle)

  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      "data-slot": "attachment-description",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function AttachmentActions({ render, ref, style, xstyle, className, ...props }: DivProps) {
  const { orientation } = use(AttachmentContext)
  const sx = stylex.props(
    styles.actions,
    orientation === "vertical" && styles.actionsVertical,
    xstyle,
  )

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "attachment-actions",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function AttachmentAction({ variant, size = "icon-xs", ...props }: ComponentProps<typeof Button>) {
  const { orientation } = use(AttachmentContext)

  return (
    <Button
      data-slot="attachment-action"
      variant={variant ?? (orientation === "vertical" ? "outline" : "ghost")}
      size={size}
      {...props}
    />
  )
}

function AttachmentTrigger({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"button"> & Overrides) {
  const sx = stylex.props(styles.trigger, states.rowFocusRing, xstyle)

  return useRender({
    defaultTagName: "button",
    render,
    ref,
    props: {
      ...(render ? null : { type: "button" as const }),
      "data-slot": "attachment-trigger",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function AttachmentGroup({ render, ref, style, xstyle, className, ...props }: DivProps) {
  const sx = stylex.props(styles.group, xstyle)

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "attachment-group",
      ...sx,
      ...props,
      className: clsx("scroll-fade-x no-scrollbar", sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

export {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
  attachmentStyles,
  type AttachmentMediaVariant,
  type AttachmentOrientation,
  type AttachmentSize,
  type AttachmentState,
}
