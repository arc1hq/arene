"use client"

import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { color, ease, radius } from "@ui/theme/tokens.stylex"

const skeletonSheen = "light-dark(oklch(1 0 0 / 70%), oklch(1 0 0 / 6%))"

const sweep = stylex.keyframes({
  from: { backgroundPosition: "-130vw 0" },
  to: { backgroundPosition: "30vw 0" },
})

const pulse = stylex.keyframes({
  "0%": { opacity: 1 },
  "50%": { opacity: 0.5 },
  "100%": { opacity: 1 },
})

const styles = stylex.create({
  base: {
    borderRadius: radius.md,
    backgroundColor: color.muted,
    backgroundImage: {
      default: `linear-gradient(90deg, transparent 35%, ${skeletonSheen} 50%, transparent 65%)`,
      "@media (prefers-reduced-motion: reduce)": "none",
    },
    backgroundSize: "200vw 100%",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
    animationName: {
      default: sweep,
      "@media (prefers-reduced-motion: reduce)": pulse,
    },
    animationDuration: { default: "3s", "@media (prefers-reduced-motion: reduce)": "2s" },
    animationTimingFunction: {
      default: "linear",
      "@media (prefers-reduced-motion: reduce)": ease.standard,
    },
    animationIterationCount: "infinite",
  },
})

const skeletonStyles = { base: styles.base }

type SkeletonProps = useRender.ComponentProps<"div"> & {
  xstyle?: StyleXStyles
  className?: string
}

function Skeleton({ render, ref, style, xstyle, className, ...props }: SkeletonProps) {
  const sx = stylex.props(styles.base, xstyle)

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "skeleton",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

export { Skeleton, skeletonStyles, type SkeletonProps }
