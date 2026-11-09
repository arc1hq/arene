"use client"

import { use, type CSSProperties } from "react"
import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"

import { stateStyles } from "@ui/lib/state-styles"
import { FieldStateContext } from "@ui/lib/field-state"
import { states } from "@ui/theme/states"
import { color, duration, ease, radius, shadow, space } from "@ui/theme/tokens.stylex"

const switchTrackBg = `light-dark(${color.input}, color-mix(in oklab, ${color.input} 80%, transparent))`
const switchThumbBg = `light-dark(${color.background}, ${color.foreground})`
const switchThumbCheckedBg = `light-dark(${color.background}, ${color.primaryForeground})`

const styles = stylex.create({
  root: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
    borderRadius: radius.full,
    borderWidth: 1,
    borderStyle: "solid",
    backgroundColor: switchTrackBg,
    backgroundOrigin: "border-box",
    transitionProperty: "background-color, border-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
    "::after": {
      content: '""',
      position: "absolute",
      insetInline: `calc(-1 * ${space.s3})`,
      insetBlock: `calc(-1 * ${space.s2})`,
    },
  },
  checked: {
    backgroundColor: color.primary,
    backgroundImage: `linear-gradient(to bottom, ${color.buttonPrimarySheen}, transparent)`,
  },
  thumb: {
    position: "relative",
    insetInlineStart: 0,
    width: "var(--carbon-switch-thumb)",
    height: "var(--carbon-switch-thumb)",
    borderRadius: radius.full,
    backgroundColor: switchThumbBg,
    backgroundImage: `linear-gradient(to bottom, transparent, ${color.thumbShade})`,
    boxShadow: shadow.thumb,
    pointerEvents: "none",
    transitionProperty: "inset-inline-start, background-color",
    transitionDuration: {
      default: duration.move,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.spring,
  },
  thumbChecked: {
    insetInlineStart: "calc(100% - var(--carbon-switch-thumb))",
    backgroundColor: switchThumbCheckedBg,
  },
})

const sizes = stylex.create({
  default: {
    width: space.s8,
    height: "1.125rem",
    "--carbon-switch-thumb": space.s4,
  },
  sm: {
    width: space.s6,
    height: space.s3_5,
    "--carbon-switch-thumb": space.s3,
  },
})

const switchStyles = {
  root: styles.root,
  sizes,
  checked: styles.checked,
  disabled: states.disabled,
  invalid: states.invalidRing,
  thumb: styles.thumb,
  thumbChecked: styles.thumbChecked,
}

type SwitchSize = keyof typeof sizes

type SwitchProps = Omit<SwitchPrimitive.Root.Props, "className" | "style"> & {
  size?: SwitchSize
  xstyle?: StyleXStyles
  style?: CSSProperties
  className?: string
}

function Switch({ size = "default", xstyle, style, className, ...props }: SwitchProps) {
  const fieldState = use(FieldStateContext)
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      {...props}
      {...stateStyles(
        (state) => [
          styles.root,
          states.focusRing,
          sizes[size],
          (state.valid === false ||
            fieldState?.valid === false ||
            props["aria-invalid"] === true ||
            props["aria-invalid"] === "true") &&
            states.invalidRing,
          state.checked && styles.checked,
          state.disabled && states.disabled,
          xstyle,
        ],
        { className, style },
      )}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        {...stateStyles((state) => [styles.thumb, state.checked && styles.thumbChecked])}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch, switchStyles, type SwitchSize }
