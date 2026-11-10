"use client"

import { use } from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { FieldStateContext } from "@ui/lib/field-state"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { states } from "@ui/theme/states"
import { color, duration, ease, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  base: {
    width: "100%",
    minWidth: 0,
    minHeight: space.s16,
    fieldSizing: "content",
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: "solid",
    paddingInline: space.s2_5,
    paddingBlock: space.s2,
    fontSize: { default: text.base, [breakpoints.md]: text.sm },
    lineHeight: { default: leading.base, [breakpoints.md]: leading.sm },
    color: color.foreground,
    transitionProperty: "color, background-color, border-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
    opacity: { default: 1, ":disabled": 0.5 },
    pointerEvents: { default: null, ":disabled": "none" },
    "::placeholder": { color: color.mutedForeground },
  },
  inGroup: {
    flexGrow: 1,
    flexBasis: 0,
    minHeight: space.s16,
    borderWidth: 0,
    borderRadius: 0,
    backgroundColor: { default: color.transparent, ":disabled": color.transparent },
    boxShadow: { default: "none", ":focus-visible": "none" },
    opacity: { default: 1, ":disabled": 1 },
    resize: "none",
  },
})

const textareaStyles = {
  base: [styles.base, states.focusRing, states.fieldSurface],
  invalid: states.invalidRing,
  inGroup: styles.inGroup,
}

type TextareaProps = Omit<useRender.ComponentProps<"textarea">, "className"> & {
  xstyle?: StyleXStyles
  className?: string
}

function TextareaHost({
  render,
  ref,
  style,
  "aria-invalid": ariaInvalid,
  xstyle,
  className,
  ...props
}: TextareaProps) {
  const invalid = ariaInvalid != null && ariaInvalid !== false
  const sx = stylex.props(
    styles.base,
    states.focusRing,
    states.fieldSurface,
    invalid && states.invalidRing,
    xstyle,
  )

  return useRender({
    defaultTagName: "textarea",
    render,
    ref,
    props: {
      "data-slot": "textarea",
      ...sx,
      ...props,
      "aria-invalid": invalid || undefined,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function Textarea(props: TextareaProps) {
  const field = use(FieldStateContext)
  if (!field) return <TextareaHost {...props} />
  return (
    <FieldPrimitive.Control
      value={props.value}
      defaultValue={props.defaultValue}
      name={props.name}
      disabled={props.disabled}
      render={
        <TextareaHost
          {...props}
          disabled={field.disabled || props.disabled}
          aria-invalid={field.valid === false || props["aria-invalid"]}
        />
      }
    />
  )
}

export { Textarea, textareaStyles }
