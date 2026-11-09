"use client"

import type { CSSProperties } from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { stateStyles } from "@ui/lib/state-styles"
import {
  color,
  duration,
  ease,
  leading,
  radius,
  shadow,
  space,
  text,
} from "@ui/theme/tokens.stylex"

const sweep = stylex.keyframes({
  from: { transform: "translateX(-100%)" },
  to: { transform: "translateX(400%)" },
})

const pulse = stylex.keyframes({
  "0%": { opacity: 0.35 },
  "50%": { opacity: 1 },
  "100%": { opacity: 0.35 },
})

const styles = stylex.create({
  root: {
    display: "flex",
    flexWrap: "wrap",
    gap: space.s3,
  },
  track: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    width: "100%",
    height: space.s1,
    borderRadius: radius.full,
    backgroundColor: color.muted,
    boxShadow: shadow.groove,
    overflowX: "hidden",
  },
  indicator: {
    height: "100%",
    borderRadius: radius.full,
    backgroundColor: color.primary,
    backgroundImage: `linear-gradient(to bottom, ${color.buttonPrimarySheen}, transparent)`,
    transitionProperty: "width",
    transitionDuration: {
      default: duration.panel,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.spring,
  },
  indeterminate: {
    width: { default: "25%", "@media (prefers-reduced-motion: reduce)": "100%" },
    animationName: { default: sweep, "@media (prefers-reduced-motion: reduce)": pulse },
    animationDuration: { default: "1.2s", "@media (prefers-reduced-motion: reduce)": "2s" },
    animationTimingFunction: {
      default: "linear",
      "@media (prefers-reduced-motion: reduce)": ease.standard,
    },
    animationIterationCount: "infinite",
  },
  label: {
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 500,
  },
  value: {
    marginInlineStart: "auto",
    color: color.mutedForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontVariantNumeric: "tabular-nums",
  },
})

const progressStyles = {
  root: styles.root,
  track: styles.track,
  indicator: styles.indicator,
  indeterminate: styles.indeterminate,
  label: styles.label,
  value: styles.value,
}

type StyleProps = {
  xstyle?: StyleXStyles
  className?: string
}

type StateOverrides = StyleProps & { style?: CSSProperties }

type ProgressProps = Omit<ProgressPrimitive.Root.Props, "className"> & StyleProps

function Progress({ xstyle, className, children, ...props }: ProgressProps) {
  const sx = stylex.props(styles.root, xstyle)

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
    >
      {children}
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  )
}

function ProgressTrack({
  xstyle,
  className,
  ...props
}: Omit<ProgressPrimitive.Track.Props, "className"> & StyleProps) {
  const sx = stylex.props(styles.track, xstyle)

  return (
    <ProgressPrimitive.Track
      data-slot="progress-track"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
    />
  )
}

function ProgressIndicator({
  xstyle,
  style,
  className,
  ...props
}: Omit<ProgressPrimitive.Indicator.Props, "className" | "style"> & StateOverrides) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      {...props}
      {...stateStyles(
        (state) => [
          styles.indicator,
          state.status === "indeterminate" && styles.indeterminate,
          xstyle,
        ],
        { className, style },
      )}
    />
  )
}

function ProgressLabel({
  xstyle,
  className,
  ...props
}: Omit<ProgressPrimitive.Label.Props, "className"> & StyleProps) {
  const sx = stylex.props(styles.label, xstyle)

  return (
    <ProgressPrimitive.Label
      data-slot="progress-label"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
    />
  )
}

function ProgressValue({
  xstyle,
  className,
  ...props
}: Omit<ProgressPrimitive.Value.Props, "className"> & StyleProps) {
  const sx = stylex.props(styles.value, xstyle)

  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
    />
  )
}

export { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue, progressStyles }
