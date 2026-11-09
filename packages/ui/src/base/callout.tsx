"use client"

import { useRender } from "@base-ui/react/use-render"
import type { ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import {
  CircleCheck,
  Info,
  Lightbulb,
  NotebookPen,
  OctagonAlert,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react"

import { color, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const calloutDescription = "light-dark(oklch(0.5 0 0), oklch(0.708 0 0))"

type CalloutType = "note" | "info" | "tip" | "warn" | "danger" | "success"

const icons: Record<CalloutType, LucideIcon> = {
  note: NotebookPen,
  info: Info,
  tip: Lightbulb,
  warn: TriangleAlert,
  danger: OctagonAlert,
  success: CircleCheck,
}

const styles = stylex.create({
  root: {
    display: "flex",
    gap: space.s3,
    marginBlock: space.s6,
    paddingInline: space.s4,
    paddingBlock: space.s3_5,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderStyle: "solid",
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
  icon: { marginBlockStart: space.s0_5, flexShrink: 0 },
  body: { minWidth: 0, flexGrow: 1 },
  title: { color: color.foreground, marginBlockEnd: space.s1, fontWeight: 500 },
  description: { color: calloutDescription },
})

const containers = stylex.create({
  note: { borderColor: color.border, backgroundColor: color.tray },
  info: { borderColor: color.calloutInfoBorder, backgroundColor: color.calloutInfoBg },
  tip: { borderColor: color.calloutTipBorder, backgroundColor: color.calloutTipBg },
  warn: { borderColor: color.calloutWarnBorder, backgroundColor: color.calloutWarnBg },
  danger: {
    borderColor: `color-mix(in oklab, ${color.destructive} 30%, transparent)`,
    backgroundColor: `color-mix(in oklab, ${color.destructive} 6%, transparent)`,
  },
  success: { borderColor: color.calloutSuccessBorder, backgroundColor: color.calloutSuccessBg },
})

const accents = stylex.create({
  note: { color: color.mutedForeground },
  info: { color: color.calloutInfoAccent },
  tip: { color: color.calloutTipAccent },
  warn: { color: color.calloutWarnAccent },
  danger: { color: color.destructive },
  success: { color: color.calloutSuccessAccent },
})

type CalloutProps = Omit<useRender.ComponentProps<"div">, "title"> & {
  type?: CalloutType | (string & {})
  title?: ReactNode
  icon?: ReactNode
  xstyle?: StyleXStyles
}

function Callout({
  render,
  ref,
  style,
  type = "note",
  title,
  icon,
  xstyle,
  className,
  children,
  ...props
}: CalloutProps) {
  const variant = (type in containers ? type : "note") as CalloutType
  const Icon = icons[variant]

  const sx = stylex.props(styles.root, containers[variant], xstyle)

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "callout",
      "data-callout-type": type,
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
      children: (
        <>
          <div {...stylex.props(styles.icon, accents[variant])}>{icon ?? <Icon aria-hidden />}</div>
          <div {...stylex.props(styles.body)}>
            {title && <CalloutTitle>{title}</CalloutTitle>}
            {children}
          </div>
        </>
      ),
    },
  })
}

function CalloutTitle({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"p"> & { xstyle?: StyleXStyles }) {
  const sx = stylex.props(styles.title, xstyle)
  return useRender({
    defaultTagName: "p",
    render,
    ref,
    props: {
      "data-slot": "callout-title",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function CalloutDescription({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"div"> & { xstyle?: StyleXStyles }) {
  const sx = stylex.props(styles.description, xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "callout-description",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

export { Callout, CalloutDescription, CalloutTitle, type CalloutType }
