"use client"

import type { CSSProperties } from "react"
import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"

import { VStack, type SpacingStep } from "@ui/base/stack"
import { stateStyles } from "@ui/lib/state-styles"
import { leading, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: { minWidth: 0 },
  legend: { marginBlockEnd: space.s1_5, fontWeight: 500 },
})
const variants = stylex.create({
  legend: { fontSize: text.base, lineHeight: leading.base },
  label: { fontSize: text.sm, lineHeight: leading.sm },
})
type FieldLegendVariant = keyof typeof variants
type Overrides = { xstyle?: StyleXStyles; className?: string; style?: CSSProperties }
type FieldsetProps = Omit<FieldsetPrimitive.Root.Props, "className" | "style"> &
  Overrides & { gap?: SpacingStep }
type FieldsetLegendProps = Omit<FieldsetPrimitive.Legend.Props, "className" | "style"> &
  Overrides & { variant?: FieldLegendVariant }
function Fieldset({ gap = 4, xstyle, className, style, render, ...props }: FieldsetProps) {
  return (
    <FieldsetPrimitive.Root
      data-slot="fieldset"
      {...props}
      render={(rootProps, state) => (
        <VStack
          {...rootProps}
          xstyle={[styles.root, xstyle]}
          render={typeof render === "function" ? (p) => render(p, state) : (render ?? <fieldset />)}
          gap={gap}
        />
      )}
      className={className}
      style={style}
    />
  )
}
function FieldsetLegend({
  variant = "legend",
  xstyle,
  className,
  style,
  ...props
}: FieldsetLegendProps) {
  return (
    <FieldsetPrimitive.Legend
      data-slot="fieldset-legend"
      data-variant={variant}
      {...props}
      {...stateStyles(() => [styles.legend, variants[variant], xstyle], { className, style })}
    />
  )
}
const fieldsetStyles = { base: styles.root, legend: styles.legend, variants }
export {
  Fieldset,
  FieldsetLegend,
  fieldsetStyles,
  type FieldLegendVariant,
  type FieldsetLegendProps,
  type FieldsetProps,
}
