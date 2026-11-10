"use client"

import type { CSSProperties } from "react"
import { Form as FormPrimitive } from "@base-ui/react/form"
import type { StyleXStyles } from "@stylexjs/stylex"

import { stateStyles } from "@ui/lib/state-styles"

function Form({
  xstyle,
  className,
  style,
  ...props
}: Omit<FormPrimitive.Props, "className" | "style"> & {
  xstyle?: StyleXStyles
  className?: string
  style?: CSSProperties
}) {
  return (
    <FormPrimitive
      data-slot="form"
      {...props}
      {...stateStyles(() => [xstyle], { className, style })}
    />
  )
}
export { Form }
