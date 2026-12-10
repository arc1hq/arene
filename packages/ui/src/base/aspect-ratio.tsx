"use client"

import type { CSSProperties } from "react"
import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

const styles = stylex.create({
  base: { position: "relative", width: "100%" },
})

const aspectRatioStyles = { base: styles.base }

type AspectRatioProps = useRender.ComponentProps<"div"> & {
  ratio?: number
  xstyle?: StyleXStyles
  style?: CSSProperties
}

function AspectRatio({
  render,
  ref,
  ratio = 16 / 9,
  xstyle,
  className,
  style,
  ...props
}: AspectRatioProps) {
  const sx = stylex.props(styles.base, xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "aspect-ratio",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, aspectRatio: ratio, ...style },
    },
  })
}

export { AspectRatio, aspectRatioStyles, type AspectRatioProps }
