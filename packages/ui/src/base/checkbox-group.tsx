"use client"

import { use, type CSSProperties } from "react"
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"

import { FieldStateContext } from "@ui/lib/field-state"
import { stateStyles } from "@ui/lib/state-styles"
import { space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({ root: { display: "flex", flexDirection: "column", gap: space.s3 } })
const checkboxGroupStyles = { base: styles.root }

type CheckboxGroupProps = Omit<CheckboxGroupPrimitive.Props, "className" | "style"> & {
  xstyle?: StyleXStyles
  className?: string
  style?: CSSProperties
}

function CheckboxGroup({ xstyle, className, style, ...props }: CheckboxGroupProps) {
  const fieldState = use(FieldStateContext)
  const disabled = props.disabled === true || fieldState?.disabled === true
  return (
    <CheckboxGroupPrimitive
      data-slot="checkbox-group"
      aria-disabled={disabled || undefined}
      {...props}
      {...stateStyles(() => [styles.root, xstyle], { className, style })}
    />
  )
}

export { CheckboxGroup, checkboxGroupStyles, type CheckboxGroupProps }
