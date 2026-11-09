"use client"

import { createContext, use, type CSSProperties } from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"

import { ButtonGroupContext, buttonStyles } from "@ui/base/button"
import { stateStyles } from "@ui/lib/state-styles"
import { states } from "@ui/theme/states"
import { color, radius, space } from "@ui/theme/tokens.stylex"

const pressedBg = "light-dark(oklch(0.93 0 0), oklch(0.3 0 0))"

const styles = stylex.create({
  pressed: {
    backgroundColor: pressedBg,
    color: color.foreground,
    "--carbon-button-highlight": color.transparent,
    "--carbon-button-drop": color.transparent,
  },
  pressedKey: {
    color: color.secondaryForeground,
    backgroundClip: "border-box",
    "--carbon-button-highlight": color.buttonSecondaryHighlight,
    "--carbon-button-drop": color.buttonSecondaryDrop,
  },
  onWell: { backgroundColor: { default: null, ":hover": color.itemHighlightBg } },
  segment: {
    "--carbon-button-radius": `calc(var(--carbon-toggle-group-radius, ${radius.lg}) - 3px)`,
  },
})
const minimums = stylex.create({
  default: { minWidth: space.s8 },
  sm: { minWidth: space.s7 },
  lg: { minWidth: space.s9 },
})
const variants = { default: buttonStyles.variants.ghost, outline: buttonStyles.variants.outline }
const sizes = {
  default: [buttonStyles.sizes.default, minimums.default],
  sm: [buttonStyles.sizes.sm, minimums.sm],
  lg: [buttonStyles.sizes.lg, minimums.lg],
}
const toggleStyles = {
  base: buttonStyles.base,
  variants,
  sizes,
  pressed: styles.pressed,
  pressedKey: [states.key, states.keySurface, styles.pressedKey],
  onWell: styles.onWell,
  pressedOnWell: states.wellKey,
  segment: styles.segment,
  disabled: states.disabled,
}
type ToggleVariant = keyof typeof variants
type ToggleSize = keyof typeof sizes

const ToggleGroupContext = createContext<{
  variant?: ToggleVariant
  size?: ToggleSize
  onWell?: boolean
  segmented?: boolean
} | null>(null)

type ToggleProps<Value extends string = string> = Omit<
  TogglePrimitive.Props<Value>,
  "className" | "style"
> & {
  variant?: ToggleVariant
  size?: ToggleSize
  xstyle?: StyleXStyles
  className?: string
  style?: CSSProperties
}

function Toggle<Value extends string = string>({
  variant,
  size,
  xstyle,
  className,
  style,
  ...props
}: ToggleProps<Value>) {
  const group = use(ToggleGroupContext)
  const joined = use(ButtonGroupContext)
  const resolvedVariant = group?.variant ?? variant ?? "default"
  const resolvedSize = group?.size ?? size ?? "default"
  return (
    <TogglePrimitive
      data-slot="toggle"
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      {...props}
      {...stateStyles(
        (state) => [
          buttonStyles.base,
          variants[resolvedVariant],
          sizes[resolvedSize],
          group?.onWell && resolvedVariant === "default" && styles.onWell,
          group?.segmented && styles.segment,
          state.pressed && !group?.onWell && styles.pressed,
          state.pressed &&
            group?.onWell && [states.key, states.keySurface, styles.pressedKey, states.wellKey],
          props["aria-invalid"] && states.invalidRing,
          state.disabled && states.disabled,
          joined && buttonStyles.group[joined.orientation],
          xstyle,
        ],
        { className, style, hook: "carbon-icons" },
      )}
    />
  )
}

export {
  Toggle,
  ToggleGroupContext,
  toggleStyles,
  type ToggleProps,
  type ToggleVariant,
  type ToggleSize,
}
