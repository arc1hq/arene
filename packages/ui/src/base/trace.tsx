"use client"

import { createContext, use, type ComponentProps } from "react"
import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  collapsibleStyles,
} from "@ui/base/collapsible"
import { shimmerStyles } from "@ui/lib/shimmer"
import { states } from "@ui/theme/states"
import { color, duration, ease, font, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: space.s2,
    width: "100%",
    minWidth: 0,
    "--arene-icon-size": space.s4,
  },
  trigger: {
    display: "flex",
    width: "fit-content",
    maxWidth: "100%",
    minWidth: 0,
    borderRadius: radius.md,
    "--arene-trace-line-color": { default: null, ":hover": color.foreground },
  },
  line: {
    display: "flex",
    alignItems: "center",
    gap: space.s2,
    width: "fit-content",
    maxWidth: "100%",
    minWidth: 0,
    borderRadius: radius.md,
    fontSize: text.sm,
    lineHeight: leading.sm,
    textAlign: "start",
    color: {
      default: `var(--arene-trace-line-color, ${color.mutedForeground})`,
      ":is(a, button):hover": color.foreground,
    },
    transitionProperty: "color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  icon: {
    display: "flex",
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    width: `var(--arene-icon-size, ${space.s4})`,
    height: `var(--arene-icon-size, ${space.s4})`,
    marginInlineStart: { default: `calc(-1 * ${space.s1})`, ":first-child": 0 },
  },
  iconPending: { opacity: 0.6 },
  title: {
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  description: {
    flexShrink: 0,
    fontFamily: font.mono,
    fontSize: text.xs,
    lineHeight: leading.xs,
    color: color.mutedForeground,
  },
  collapsible: { minWidth: 0 },
  content: {
    minWidth: 0,
    paddingBlockStart: space.s2,
    paddingBlockEnd: space.s1,
    paddingInlineStart: `calc(var(--arene-icon-size, ${space.s4}) / 2 - 1px)`,
  },
  contentInner: {
    minWidth: 0,
    borderInlineStartWidth: 1,
    borderInlineStartStyle: "solid",
    borderInlineStartColor: color.border,
    paddingInlineStart: space.s4,
    paddingInlineEnd: space.s1,
    fontSize: text.sm,
    lineHeight: leading.sm,
    color: color.mutedForeground,
    overflowWrap: "break-word",
  },
})

const statuses = stylex.create({
  running: {},
  error: { color: color.destructiveInk },
  pending: {},
})

const traceStyles = {
  base: styles.root,
  line: [styles.line, states.rowFocusRing],
  statuses,
  icon: styles.icon,
  iconPending: styles.iconPending,
  title: styles.title,
  description: styles.description,
  content: styles.contentInner,
}

type TraceStatus = keyof typeof statuses

type TraceLabels = Record<TraceStatus, string>

const defaultTraceLabels: TraceLabels = {
  running: "Running",
  error: "Error",
  pending: "Pending",
}

const TraceLabelsContext = createContext<TraceLabels>(defaultTraceLabels)

const TraceLineContext = createContext<TraceStatus | undefined>(undefined)

const TraceTriggerContext = createContext(false)

type Overrides = { xstyle?: StyleXStyles; className?: string }

type TraceProps = useRender.ComponentProps<"div"> & Overrides & { labels?: Partial<TraceLabels> }

function Trace({ render, ref, style, xstyle, className, labels, ...props }: TraceProps) {
  const sx = stylex.props(styles.root, xstyle)
  const element = useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "trace",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
  return (
    <TraceLabelsContext value={{ ...defaultTraceLabels, ...labels }}>{element}</TraceLabelsContext>
  )
}

type TraceLineProps = useRender.ComponentProps<"span", { status: TraceStatus | undefined }> &
  Overrides & { status?: TraceStatus }

function TraceLine({
  render,
  ref,
  status,
  style,
  xstyle,
  className,
  children,
  ...props
}: TraceLineProps) {
  const inTrigger = use(TraceTriggerContext)
  const labels = use(TraceLabelsContext)
  const sx = stylex.props(traceStyles.line, status && statuses[status], xstyle)
  const element = useRender({
    defaultTagName: "span",
    render,
    ref,
    state: { status },
    props: {
      "data-slot": "trace-line",
      "aria-busy": status === "running" || undefined,
      ...sx,
      ...props,
      className: clsx("arene-icons", sx.className, className),
      style: { ...sx.style, ...style },
      children: (
        <>
          {children}
          {inTrigger && (
            <TraceIcon>
              <CaretRightIcon {...stylex.props(collapsibleStyles.chevronInline)} />
            </TraceIcon>
          )}
          {status && (
            <span data-slot="trace-status" {...stylex.props(states.srOnly)}>
              {labels[status]}
            </span>
          )}
        </>
      ),
    },
  })
  return <TraceLineContext value={status}>{element}</TraceLineContext>
}

function TraceIcon({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"span"> & Overrides) {
  const status = use(TraceLineContext)
  const sx = stylex.props(styles.icon, status === "pending" && styles.iconPending, xstyle)
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      "data-slot": "trace-icon",
      "aria-hidden": "true",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function TraceTitle({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"span"> & Overrides) {
  const status = use(TraceLineContext)
  const sx = stylex.props(styles.title, status === "running" && shimmerStyles.base, xstyle)
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      "data-slot": "trace-title",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function TraceDescription({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"span"> & Overrides) {
  const sx = stylex.props(styles.description, xstyle)
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      "data-slot": "trace-description",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function TraceCollapsible({ xstyle, ...props }: ComponentProps<typeof Collapsible>) {
  return (
    <Collapsible data-slot="trace-collapsible" xstyle={[styles.collapsible, xstyle]} {...props} />
  )
}

function TraceCollapsibleTrigger({
  xstyle,
  children,
  ...props
}: ComponentProps<typeof CollapsibleTrigger>) {
  return (
    <CollapsibleTrigger
      data-slot="trace-collapsible-trigger"
      xstyle={[styles.trigger, states.rowFocusRing, xstyle]}
      {...props}
    >
      <TraceTriggerContext value={true}>{children}</TraceTriggerContext>
    </CollapsibleTrigger>
  )
}

function TraceCollapsibleContent({
  xstyle,
  className,
  children,
  ...props
}: ComponentProps<typeof CollapsibleContent>) {
  const sx = stylex.props(styles.contentInner, xstyle)
  return (
    <CollapsibleContent data-slot="trace-collapsible-content" xstyle={styles.content} {...props}>
      <div
        data-slot="trace-collapsible-content-inner"
        {...sx}
        className={clsx(sx.className, className)}
      >
        {children}
      </div>
    </CollapsibleContent>
  )
}

export {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
  defaultTraceLabels,
  traceStyles,
  type TraceLabels,
  type TraceLineProps,
  type TraceProps,
  type TraceStatus,
}
