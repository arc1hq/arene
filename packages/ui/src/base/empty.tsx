"use client"

import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { states } from "@ui/theme/states"
import { color, leading, radius, space, text, width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    flexGrow: 1,
    minWidth: 0,
    rowGap: space.s6,
    padding: { default: space.s6, [breakpoints.md]: space.s12 },
    borderRadius: radius.xl,
    backgroundColor: color.surfaceContainerLow,
    color: color.foreground,
    textAlign: "center",
    textWrap: "balance",
  },
  header: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    rowGap: space.s1,
    maxWidth: width.sm,
  },
  media: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginBlockEnd: space.s3,
  },
  title: {
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 500,
  },
  description: {
    color: color.mutedForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
  content: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    rowGap: space.s4,
    width: "100%",
    maxWidth: width.sm,
    minWidth: 0,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
})

const mediaVariants = stylex.create({
  default: {},
  icon: {
    width: space.s10,
    height: space.s10,
    "--arene-icon-size": space.s5,
  },
})

const emptyStyles = {
  base: styles.root,
  header: styles.header,
  media: styles.media,
  mediaVariants: { default: mediaVariants.default, icon: [states.iconTile, mediaVariants.icon] },
  title: styles.title,
  description: styles.description,
  content: styles.content,
}

type EmptyMediaVariant = keyof typeof mediaVariants

type Overrides = { xstyle?: StyleXStyles; className?: string }

type EmptyProps = useRender.ComponentProps<"div"> & Overrides

type EmptyMediaProps = EmptyProps & { variant?: EmptyMediaVariant }

type EmptyDescriptionProps = useRender.ComponentProps<"p"> & Overrides

function Empty({ render, ref, style, xstyle, className, ...props }: EmptyProps) {
  const sx = stylex.props(styles.root, xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "empty",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function EmptyHeader({ render, ref, style, xstyle, className, ...props }: EmptyProps) {
  const sx = stylex.props(styles.header, xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "empty-header",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function EmptyMedia({
  variant = "default",
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: EmptyMediaProps) {
  const sx = stylex.props(
    styles.media,
    variant === "icon" && states.iconTile,
    mediaVariants[variant],
    xstyle,
  )
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "empty-media",
      "data-variant": variant,
      ...sx,
      ...props,
      className: clsx("arene-icons", sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function EmptyTitle({ render, ref, style, xstyle, className, ...props }: EmptyProps) {
  const sx = stylex.props(styles.title, xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "empty-title",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function EmptyDescription({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: EmptyDescriptionProps) {
  const sx = stylex.props(styles.description, xstyle)
  return useRender({
    defaultTagName: "p",
    render,
    ref,
    props: {
      "data-slot": "empty-description",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function EmptyContent({ render, ref, style, xstyle, className, ...props }: EmptyProps) {
  const sx = stylex.props(styles.content, xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "empty-content",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

export {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  emptyStyles,
  type EmptyDescriptionProps,
  type EmptyMediaProps,
  type EmptyMediaVariant,
  type EmptyProps,
}
