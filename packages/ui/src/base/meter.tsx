"use client"

import type { CSSProperties } from "react"
import { Meter as MeterPrimitive } from "@base-ui/react/meter"
import type { StyleXStyles } from "@stylexjs/stylex"

import { progressStyles } from "@ui/base/progress"
import { stateStyles } from "@ui/lib/state-styles"

const meterStyles = {
  base: progressStyles.base,
  track: progressStyles.track,
  indicator: progressStyles.indicator,
  label: progressStyles.label,
  value: progressStyles.value,
}

type Overrides = { xstyle?: StyleXStyles; className?: string; style?: CSSProperties }

function Meter({
  xstyle,
  className,
  style,
  children,
  ...props
}: Omit<MeterPrimitive.Root.Props, "className" | "style"> & Overrides) {
  return (
    <MeterPrimitive.Root
      data-slot="meter"
      {...props}
      {...stateStyles(() => [meterStyles.base, xstyle], { className, style })}
    >
      {children}
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </MeterPrimitive.Root>
  )
}

function MeterTrack({
  xstyle,
  className,
  style,
  ...props
}: Omit<MeterPrimitive.Track.Props, "className" | "style"> & Overrides) {
  return (
    <MeterPrimitive.Track
      data-slot="meter-track"
      {...props}
      {...stateStyles(() => [meterStyles.track, xstyle], { className, style })}
    />
  )
}

function MeterIndicator({
  xstyle,
  className,
  style,
  ...props
}: Omit<MeterPrimitive.Indicator.Props, "className" | "style"> & Overrides) {
  return (
    <MeterPrimitive.Indicator
      data-slot="meter-indicator"
      {...props}
      {...stateStyles(() => [meterStyles.indicator, xstyle], { className, style })}
    />
  )
}

function MeterLabel({
  xstyle,
  className,
  style,
  ...props
}: Omit<MeterPrimitive.Label.Props, "className" | "style"> & Overrides) {
  return (
    <MeterPrimitive.Label
      data-slot="meter-label"
      {...props}
      {...stateStyles(() => [meterStyles.label, xstyle], { className, style })}
    />
  )
}

function MeterValue({
  xstyle,
  className,
  style,
  ...props
}: Omit<MeterPrimitive.Value.Props, "className" | "style"> & Overrides) {
  return (
    <MeterPrimitive.Value
      data-slot="meter-value"
      {...props}
      {...stateStyles(() => [meterStyles.value, xstyle], { className, style })}
    />
  )
}

export { Meter, MeterTrack, MeterIndicator, MeterLabel, MeterValue, meterStyles }
