"use client"

import type { CSSProperties } from "react"
import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { width } from "@ui/theme/tokens.stylex"
import { gapStyles, type SpacingStep } from "@ui/lib/spacing"

const styles = stylex.create({ base: { display: "grid", minWidth: 0 } })
const columnsStyles = stylex.create({
  1: { gridTemplateColumns: "minmax(0, 1fr)" },
  2: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
  3: { gridTemplateColumns: "repeat(3, minmax(0, 1fr))" },
})
const autoFit = stylex.create({
  narrow: { gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${width.narrow}), 1fr))` },
  xs: { gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${width.xs}), 1fr))` },
})
const gridStyles = { base: styles.base, columns: columnsStyles, autoFit, gap: gapStyles }

type GridProps = useRender.ComponentProps<"div"> & {
  gap?: SpacingStep
  xstyle?: StyleXStyles
  style?: CSSProperties
} & (
    | { columns?: keyof typeof columnsStyles; minWidth?: never }
    | { columns?: never; minWidth: keyof typeof autoFit }
  )

function Grid({
  render,
  ref,
  columns,
  minWidth,
  gap,
  xstyle,
  className,
  style,
  ...props
}: GridProps) {
  const sx = stylex.props(
    styles.base,
    minWidth == null ? columnsStyles[columns ?? 1] : autoFit[minWidth],
    gap != null && gapStyles[gap],
    xstyle,
  )
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "grid",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

export { Grid, gridStyles, type GridProps }
