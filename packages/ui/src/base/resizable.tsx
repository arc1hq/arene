"use client"

import { createContext, use } from "react"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import * as ResizablePrimitive from "react-resizable-panels"

import { color, duration, ease, radius, space } from "@ui/theme/tokens.stylex"

type ResizableOrientation = "horizontal" | "vertical"

type ResizableHandleLabels = { handle: string }

const defaultResizableHandleLabels: ResizableHandleLabels = { handle: "Resize panels" }

const ResizableContext = createContext<ResizableOrientation>("horizontal")

const styles = stylex.create({
  handle: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: { default: color.border, ":focus-visible": color.ring },
    backgroundColor: "currentColor",
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    outlineColor: color.ring,
    transitionProperty: "color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  grip: {
    flexShrink: 0,
    borderRadius: radius.full,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color.border,
    backgroundColor: color.background,
  },
})

const handleStyles = stylex.create({
  horizontal: { width: 1 },
  vertical: { height: 1 },
})

const gripStyles = stylex.create({
  horizontal: { width: space.s1_5, height: space.s6 },
  vertical: { width: space.s6, height: space.s1_5 },
})

const resizableStyles = {
  handle: styles.handle,
  handles: handleStyles,
  grip: styles.grip,
  grips: gripStyles,
}

type StyleProps = {
  xstyle?: StyleXStyles
  className?: string
}

type ResizablePanelGroupProps = Omit<ResizablePrimitive.GroupProps, "className"> & StyleProps

function ResizablePanelGroup({
  orientation = "horizontal",
  xstyle,
  className,
  style,
  children,
  ...props
}: ResizablePanelGroupProps) {
  const sx = stylex.props(xstyle)

  return (
    <ResizableContext value={orientation}>
      <ResizablePrimitive.Group
        data-slot="resizable-panel-group"
        data-orientation={orientation}
        orientation={orientation}
        {...sx}
        {...props}
        className={clsx(sx.className, className)}
        style={{ ...sx.style, ...style }}
      >
        {children}
      </ResizablePrimitive.Group>
    </ResizableContext>
  )
}

type ResizablePanelProps = Omit<ResizablePrimitive.PanelProps, "className"> & StyleProps

function ResizablePanel({ xstyle, className, style, ...props }: ResizablePanelProps) {
  const sx = stylex.props(xstyle)

  return (
    <ResizablePrimitive.Panel
      data-slot="resizable-panel"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type ResizableHandleProps = Omit<ResizablePrimitive.SeparatorProps, "className"> &
  StyleProps & {
    withHandle?: boolean
    labels?: Partial<ResizableHandleLabels>
  }

function ResizableHandle({
  withHandle = false,
  labels,
  xstyle,
  className,
  style,
  ...props
}: ResizableHandleProps) {
  const orientation = use(ResizableContext)
  const sx = stylex.props(styles.handle, handleStyles[orientation], xstyle)

  return (
    <ResizablePrimitive.Separator
      data-slot="resizable-handle"
      aria-label={{ ...defaultResizableHandleLabels, ...labels }.handle}
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    >
      {withHandle && (
        <div
          data-slot="resizable-handle-grip"
          {...stylex.props(styles.grip, gripStyles[orientation])}
        />
      )}
    </ResizablePrimitive.Separator>
  )
}

export {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  defaultResizableHandleLabels,
  resizableStyles,
  type ResizableHandleLabels,
  type ResizableHandleProps,
  type ResizableOrientation,
  type ResizablePanelGroupProps,
  type ResizablePanelProps,
}
