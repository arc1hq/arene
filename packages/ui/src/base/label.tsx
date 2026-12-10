"use client"

import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { states } from "@ui/theme/states"
import { leading, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  base: {
    display: "flex",
    alignItems: "center",
    gap: space.s2,
    userSelect: "none",
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 500,
    "--arene-icon-size": space.s4,
  },
})

const labelStyles = { base: styles.base, disabled: states.disabled }

type LabelProps = useRender.ComponentProps<"label", { disabled: boolean | undefined }> & {
  disabled?: boolean
  xstyle?: StyleXStyles
  className?: string
}

function Label({ render, ref, style, disabled, xstyle, className, ...props }: LabelProps) {
  const sx = stylex.props(styles.base, disabled && states.disabled, xstyle)

  return useRender({
    defaultTagName: "label",
    render,
    ref,
    state: { disabled },
    props: {
      "data-slot": "label",
      ...sx,
      ...props,
      className: clsx("arene-icons", sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

export { Label, labelStyles, type LabelProps }
