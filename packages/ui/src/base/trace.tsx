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
    "--carbon-icon-size": space.s4,
  },
  trigger: {
    display: "flex",
    width: "fit-content",
    maxWidth: "100%",
    minWidth: 0,
    borderRadius: radius.md,
    cursor: "pointer",
    "--carbon-trace-line-color": { default: null, ":hover": color.foreground },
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
      default: `var(--carbon-trace-line-color, ${color.mutedForeground})`,
      ":is(a, button):hover": color.foreground,
    },
    cursor: { default: null, ":is(a, button)": "pointer" },
    transitionProperty: "color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  icon: {
    display: "flex",
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    width: `var(--carbon-icon-size, ${space.s4})`,
    height: `var(--carbon-icon-size, ${space.s4})`,
    marginInlineStart: { default: `calc(-1 * ${space.s1})`, ":first-child": 0 },
  },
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
    color: `color-mix(in oklab, ${color.mutedForeground} 70%, transparent)`,
  },
  collapsible: { minWidth: 0 },
  content: {
    minWidth: 0,
    paddingBlockStart: space.s2,
    paddingBlockEnd: space.s1,
    paddingInlineStart: `calc(var(--carbon-icon-size, ${space.s4}) / 2 - 1px)`,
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
  error: { color: color.destructive },
  pending: { opacity: 0.6 },
})

const traceStyles = {
  base: styles.root,
  line: [styles.line, states.rowFocusRing],
  statuses,
  icon: styles.icon,
  title: styles.title,
  description: styles.description,
  content: styles.contentInner,
}

type TraceStatus = keyof typeof statuses

const TraceLineContext = createContext<TraceStatus | undefined>(undefined)

const TraceTriggerContext = createContext(false)

type Overrides = { xstyle?: StyleXStyles; className?: string }

function Trace({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"div"> & Overrides) {
  const sx = stylex.props(styles.root, xstyle)
  return useRender({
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
  const sx = stylex.props(traceStyles.line, status && statuses[status], xstyle)
  const element = useRender({
    defaultTagName: "span",
    render,
    ref,
    state: { status },
    props: {
      "data-slot": "trace-line",
      ...sx,
      ...props,
      className: clsx("carbon-icons", sx.className, className),
      style: { ...sx.style, ...style },
      children: (
        <>
          {children}
          {inTrigger && (
            <TraceIcon>
              <CaretRightIcon {...stylex.props(collapsibleStyles.chevronInline)} />
            </TraceIcon>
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
  const sx = stylex.props(styles.icon, xstyle)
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
  traceStyles,
  type TraceStatus,
}
