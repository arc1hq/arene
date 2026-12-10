"use client"

import type { CSSProperties } from "react"
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown"

import { collapsibleStyles } from "@ui/base/collapsible"
import { stateStyles } from "@ui/lib/state-styles"
import { accordionTrigger } from "@ui/theme/markers.stylex"
import { states } from "@ui/theme/states"
import { color, duration, ease, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: { display: "flex", flexDirection: "column", width: "100%" },
  item: {
    borderBlockEndWidth: { default: 1, ":last-child": 0 },
    borderBlockEndStyle: "solid",
  },
  header: { display: "flex" },
  trigger: {
    display: "flex",
    flexGrow: 1,
    alignItems: "flex-start",
    gap: space.s2,
    textAlign: "start",
    paddingBlock: space.s2_5,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 500,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: "solid",
    "--arene-border-color": color.transparent,
    "--arene-collapsible-open": 0,
    transitionProperty: "border-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
    "--arene-icon-size": space.s4,
  },
  triggerOpen: { "--arene-collapsible-open": 1 },
  chevron: {
    flexShrink: 0,
    marginInlineStart: "auto",
    marginBlock: `calc((${text.sm} * ${leading.sm} - ${space.s4}) / 2)`,
    width: space.s4,
    height: space.s4,
    color: {
      default: color.mutedForeground,
      [stylex.when.ancestor(":hover", accordionTrigger)]: color.foreground,
    },
    transitionProperty: "color, transform",
    transitionDuration: { default: duration.move, "@media (prefers-reduced-motion: reduce)": "0s" },
    transitionTimingFunction: ease.standard,
  },
  content: {
    overflow: "hidden",
    height: "var(--accordion-panel-height)",
    fontSize: text.sm,
    lineHeight: leading.sm,
    transitionProperty: "height",
    transitionDuration: {
      default: duration.panel,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.spring,
  },
  contentHidden: { height: 0 },
  contentInner: { paddingBlockEnd: space.s2_5 },
})

type Overrides = { xstyle?: StyleXStyles; className?: string }

type AccordionProps = Omit<AccordionPrimitive.Root.Props, "className" | "style"> &
  Overrides & { style?: CSSProperties }

function Accordion({ xstyle, className, style, ...props }: AccordionProps) {
  const sx = stylex.props(styles.root, xstyle)
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type AccordionItemProps = Omit<AccordionPrimitive.Item.Props, "className" | "style"> &
  Overrides & { style?: CSSProperties }

function AccordionItem({ xstyle, className, style, ...props }: AccordionItemProps) {
  const sx = stylex.props(styles.item, xstyle)
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type AccordionTriggerProps = Omit<AccordionPrimitive.Trigger.Props, "className" | "style"> &
  Overrides & {
    style?: CSSProperties
    headerProps?: Omit<AccordionPrimitive.Header.Props, "className">
  }

function AccordionTrigger({
  xstyle,
  style,
  className,
  headerProps,
  children,
  ...props
}: AccordionTriggerProps) {
  return (
    <AccordionPrimitive.Header
      data-slot="accordion-header"
      {...stylex.props(styles.header)}
      {...headerProps}
    >
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        {...props}
        {...stateStyles(
          (state) => [
            accordionTrigger,
            styles.trigger,
            state.open && styles.triggerOpen,
            states.focusRing,
            state.disabled && states.disabled,
            xstyle,
          ],
          { className, style, hook: "arene-icons" },
        )}
      >
        {children}
        <CaretDownIcon
          data-slot="accordion-trigger-icon"
          aria-hidden="true"
          {...stylex.props(collapsibleStyles.chevron, styles.chevron)}
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

type AccordionContentProps = Omit<AccordionPrimitive.Panel.Props, "className" | "style"> &
  Overrides & { style?: CSSProperties }

function AccordionContent({ xstyle, style, className, children, ...props }: AccordionContentProps) {
  const sx = stylex.props(styles.contentInner, xstyle)
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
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
      <div data-slot="accordion-content-inner" {...sx} className={clsx(sx.className, className)}>
        {children}
      </div>
    </AccordionPrimitive.Panel>
  )
}

export {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  type AccordionContentProps,
  type AccordionItemProps,
  type AccordionProps,
  type AccordionTriggerProps,
}
