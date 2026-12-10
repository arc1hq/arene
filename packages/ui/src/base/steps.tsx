"use client"

import type { CSSProperties } from "react"
import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

type Overrides = { xstyle?: StyleXStyles; className?: string; style?: CSSProperties }

type StepsProps = useRender.ComponentProps<"div"> & Overrides

type StepProps = useRender.ComponentProps<"div"> & Overrides

function Steps({ render, ref, style, xstyle, className, ...props }: StepsProps) {
  const sx = stylex.props(xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      role: "list",
      "data-slot": "steps",
      ...sx,
      ...props,
      className: clsx("mdx-steps", sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function Step({ render, ref, style, xstyle, className, ...props }: StepProps) {
  const sx = stylex.props(xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      role: "listitem",
      "data-slot": "step",
      ...sx,
      ...props,
      className: clsx("mdx-step", sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

export { Step, Steps, type StepProps, type StepsProps }
