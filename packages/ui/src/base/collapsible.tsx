"use client"

import type { CSSProperties } from "react"
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { stateStyles } from "@ui/lib/state-styles"
import { states } from "@ui/theme/states"
import { duration, ease } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  trigger: {
    "--arene-collapsible-open": 0,
  },
  triggerOpen: { "--arene-collapsible-open": 1 },
  content: {
    overflow: "hidden",
    height: "var(--collapsible-panel-height)",
    transitionProperty: "height",
    transitionDuration: {
      default: duration.panel,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.spring,
  },
  contentHidden: { height: 0 },
})

const chevrons = stylex.create({
  chevron: {
    transform: "rotate(calc(180deg * var(--arene-collapsible-open, 0)))",
    transitionProperty: "transform",
    transitionDuration: {
      default: duration.move,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.standard,
  },
  chevronInline: {
    transform: "rotate(calc(90deg * var(--arene-collapsible-open, 0)))",
    transitionProperty: "transform",
    transitionDuration: {
      default: duration.move,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.standard,
  },
})

const collapsibleStyles = { chevron: chevrons.chevron, chevronInline: chevrons.chevronInline }

type Overrides = { xstyle?: StyleXStyles; className?: string }

type CollapsibleProps = Omit<CollapsiblePrimitive.Root.Props, "className" | "style"> &
  Overrides & { style?: CSSProperties }

function Collapsible({ xstyle, className, style, ...props }: CollapsibleProps) {
  const sx = stylex.props(xstyle)
  return (
    <CollapsiblePrimitive.Root
      data-slot="collapsible"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type CollapsibleTriggerProps = Omit<CollapsiblePrimitive.Trigger.Props, "className" | "style"> &
  Overrides & { style?: CSSProperties }

function CollapsibleTrigger({ xstyle, style, className, ...props }: CollapsibleTriggerProps) {
  return (
    <CollapsiblePrimitive.Trigger
      data-slot="collapsible-trigger"
      {...props}
      {...stateStyles(
        (state) => [
          styles.trigger,
          state.open && styles.triggerOpen,
          state.disabled && states.disabledFocusable,
          xstyle,
        ],
        {
          className,
          style,
        },
      )}
    />
  )
}

type CollapsibleContentProps = Omit<CollapsiblePrimitive.Panel.Props, "className" | "style"> &
  Overrides & { style?: CSSProperties }

function CollapsibleContent({
  xstyle,
  style,
  className,
  children,
  ...props
}: CollapsibleContentProps) {
  const sx = stylex.props(xstyle)
  return (
    <CollapsiblePrimitive.Panel
      data-slot="collapsible-content"
      {...props}
      {...stateStyles(
        (state) => [
          styles.content,
          (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
            styles.contentHidden,
        ],
        {
          style,
        },
      )}
    >
      <div data-slot="collapsible-content-inner" {...sx} className={clsx(sx.className, className)}>
        {children}
      </div>
    </CollapsiblePrimitive.Panel>
  )
}

export {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  collapsibleStyles,
  type CollapsibleContentProps,
  type CollapsibleProps,
  type CollapsibleTriggerProps,
}
