"use client"

import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { separatorStyles } from "@ui/base/separator"
import { states } from "@ui/theme/states"
import { color, duration, ease, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: space.s2,
    width: "100%",
    minHeight: space.s4,
    borderRadius: radius.md,
    color: { default: color.mutedForeground, ":is(a, button):hover": color.foreground },
    fontSize: text.sm,
    lineHeight: leading.sm,
    textAlign: "start",
    textDecorationLine: { default: null, ":is(a)": "underline" },
    textUnderlineOffset: 3,
    cursor: { default: null, ":is(a, button)": "pointer" },
    transitionProperty: "color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
    "--carbon-icon-size": space.s4,
  },
  icon: {
    display: "flex",
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    width: `var(--carbon-icon-size, ${space.s4})`,
    height: `var(--carbon-icon-size, ${space.s4})`,
  },
  content: { minWidth: 0, overflowWrap: "break-word" },
  rule: { flexGrow: 1, flexBasis: 0, minWidth: 0 },
  ruleStart: { marginInlineEnd: space.s1 },
  ruleEnd: { marginInlineStart: space.s1 },
})

const variants = stylex.create({
  default: {},
  separator: { textAlign: "center" },
  border: {
    paddingBlockEnd: space.s2,
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    borderBlockEndColor: color.border,
  },
})

const markerStyles = {
  base: [styles.root, states.rowFocusRing],
  variants,
  icon: styles.icon,
  content: styles.content,
}

const rule = [separatorStyles.base, separatorStyles.orientations.horizontal, styles.rule]

type MarkerVariant = keyof typeof variants

type Overrides = { xstyle?: StyleXStyles; className?: string }

type MarkerProps = useRender.ComponentProps<"div"> & Overrides & { variant?: MarkerVariant }

function Marker({
  render,
  ref,
  style,
  variant = "default",
  xstyle,
  className,
  children,
  ...props
}: MarkerProps) {
  const sx = stylex.props(markerStyles.base, variants[variant] ?? variants.default, xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "marker",
      "data-variant": variant,
      ...sx,
      ...props,
      className: clsx("carbon-icons", sx.className, className),
      style: { ...sx.style, ...style },
      children:
        variant === "separator" ? (
          <>
            <span aria-hidden="true" {...stylex.props(rule, styles.ruleStart)} />
            {children}
            <span aria-hidden="true" {...stylex.props(rule, styles.ruleEnd)} />
          </>
        ) : (
          children
        ),
    },
  })
}

function MarkerIcon({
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
      "data-slot": "marker-icon",
      "aria-hidden": "true",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function MarkerContent({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"span"> & Overrides) {
  const sx = stylex.props(styles.content, xstyle)
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      "data-slot": "marker-content",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

export { Marker, MarkerContent, MarkerIcon, markerStyles, type MarkerVariant }
