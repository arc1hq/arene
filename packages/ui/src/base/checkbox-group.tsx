"use client"

import type { CSSProperties } from "react"
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"

import { stateStyles } from "@ui/lib/state-styles"
import { space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({ root: { display: "flex", flexDirection: "column", gap: space.s3 } })
const checkboxGroupStyles = { root: styles.root }

function CheckboxGroup({
  xstyle,
  className,
  style,
  ...props
}: Omit<CheckboxGroupPrimitive.Props, "className" | "style"> & {
  xstyle?: StyleXStyles
  className?: string
  style?: CSSProperties
}) {
  return (
    <CheckboxGroupPrimitive
      data-slot="checkbox-group"
      {...props}
      {...stateStyles(() => [styles.root, xstyle], { className, style })}
    />
  )
}

export { CheckboxGroup, checkboxGroupStyles }
