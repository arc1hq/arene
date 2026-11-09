"use client"

import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

type StepsProps = useRender.ComponentProps<"div"> & { xstyle?: StyleXStyles }

function Steps({ render, ref, style, xstyle, className, ...props }: StepsProps) {
  const sx = stylex.props(xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "steps",
      ...sx,
      ...props,
      className: clsx("mdx-steps", sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function Step({ render, ref, style, xstyle, className, ...props }: StepsProps) {
  const sx = stylex.props(xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "step",
      ...sx,
      ...props,
      className: clsx("mdx-step", sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

export { Step, Steps }
