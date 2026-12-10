"use client"

import type { CSSProperties } from "react"
import { Form as FormPrimitive } from "@base-ui/react/form"
import type { StyleXStyles } from "@stylexjs/stylex"

import { stateStyles } from "@ui/lib/state-styles"

type FormProps = Omit<FormPrimitive.Props, "className" | "style"> & {
  xstyle?: StyleXStyles
  className?: string
  style?: CSSProperties
}

function Form({ xstyle, className, style, ...props }: FormProps) {
  return (
    <FormPrimitive
      data-slot="form"
      {...props}
      {...stateStyles(() => [xstyle], { className, style })}
    />
  )
}
export { Form, type FormProps }
