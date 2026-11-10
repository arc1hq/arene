"use client"

import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { CircleNotchIcon } from "@phosphor-icons/react/dist/csr/CircleNotch"

import { radius, space } from "@ui/theme/tokens.stylex"

const spin = stylex.keyframes({ to: { transform: "rotate(360deg)" } })

const blink = stylex.keyframes({
  "0%": { opacity: 0.25, transform: "scale(0.8)" },
  "40%": { opacity: 1, transform: "scale(1)" },
  "80%": { opacity: 0.25, transform: "scale(0.8)" },
  "100%": { opacity: 0.25, transform: "scale(0.8)" },
})

const styles = stylex.create({
  base: {
    width: `var(--carbon-icon-size, ${space.s4})`,
    height: `var(--carbon-icon-size, ${space.s4})`,
    flexShrink: 0,
    animationName: spin,
    animationDuration: "1s",
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
  },
  ring: {
    display: "inline-block",
    borderRadius: radius.full,
    backgroundImage: "conic-gradient(from 0deg, transparent 15%, currentColor)",
    maskImage: "radial-gradient(farthest-side, transparent 72%, black 75%)",
    animationDuration: "0.8s",
  },
  dots: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "space-between",
    animationName: "none",
  },
  dot: {
    width: "26%",
    height: "26%",
    borderRadius: radius.full,
    backgroundColor: "currentColor",
    animationName: blink,
    animationDuration: "1.2s",
    animationTimingFunction: "ease-in-out",
    animationIterationCount: "infinite",
  },
  dot2: { animationDelay: "0.15s" },
  dot3: { animationDelay: "0.3s" },
})

const variants = { default: null, ring: styles.ring, dots: styles.dots }

const spinnerStyles = {
  base: styles.base,
  variants,
  dot: styles.dot,
  dotDelays: [null, styles.dot2, styles.dot3],
}

type SpinnerVariant = keyof typeof variants

type SpinnerProps = useRender.ComponentProps<"svg"> & {
  variant?: SpinnerVariant
  xstyle?: StyleXStyles
  className?: string
}

function Spinner({
  variant = "default",
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: SpinnerProps) {
  const sx = stylex.props(styles.base, variants[variant], xstyle)
  const glyph = variant === "default"

  return useRender({
    defaultTagName: glyph ? "svg" : "span",
    render: render ?? (glyph ? <CircleNotchIcon /> : undefined),
    ref,
    props: {
      "data-slot": "spinner",
      "data-variant": variant,
      role: "status",
      "aria-label": "Loading",
      ...(variant === "dots" && {
        children: spinnerStyles.dotDelays.map((delay, index) => (
          <span key={index} {...stylex.props(styles.dot, delay)} />
        )),
      }),
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

export { Spinner, spinnerStyles, type SpinnerVariant }
