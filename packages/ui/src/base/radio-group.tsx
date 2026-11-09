"use client"

import { use, type CSSProperties } from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { stateStyles } from "@ui/lib/state-styles"
import { FieldStateContext } from "@ui/lib/field-state"
import { states } from "@ui/theme/states"
import { color, duration, ease, radius, space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  group: {
    display: "grid",
    gap: space.s2,
    width: "100%",
  },
  item: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: space.s4,
    height: space.s4,
    borderRadius: radius.full,
    borderWidth: 1,
    borderStyle: "solid",
    transitionProperty: "color, background-color, border-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
    "::after": {
      content: '""',
      position: "absolute",
      insetInline: `calc(-1 * ${space.s3})`,
      insetBlock: `calc(-1 * ${space.s2})`,
    },
  },
  indicator: {
    width: space.s1_5,
    height: space.s1_5,
    borderRadius: radius.full,
    boxShadow: `0 1px 1px ${color.buttonDrop}`,
    backgroundColor: color.current,
    transitionProperty: "opacity, transform",
    transitionDuration: {
      default: duration.color,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.standard,
  },
  indicatorHidden: { opacity: 0, transform: "scale(0.6)" },
})

const radioGroupStyles = {
  group: styles.group,
  item: styles.item,
  key: [states.key, states.keyChoice],
  surface: states.keySurface,
  checked: states.keyChecked,
  disabled: states.disabled,
  invalid: states.invalidRing,
}

type StyleProps = {
  xstyle?: StyleXStyles
  className?: string
}

type StateOverrides = StyleProps & { style?: CSSProperties }

type RadioGroupProps = Omit<RadioGroupPrimitive.Props, "className"> & StyleProps

function RadioGroup({ xstyle, className, ...props }: RadioGroupProps) {
  const sx = stylex.props(styles.group, xstyle)

  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
    />
  )
}

type RadioGroupItemProps = Omit<RadioPrimitive.Root.Props, "className" | "style"> & StateOverrides

function RadioGroupItem({ xstyle, style, className, ...props }: RadioGroupItemProps) {
  const fieldState = use(FieldStateContext)
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      {...props}
      {...stateStyles(
        (state) => [
          styles.item,
          states.key,
          states.keyChoice,
          states.focusRing,
          states.keySurface,
          (state.valid === false ||
            fieldState?.valid === false ||
            props["aria-invalid"] === true ||
            props["aria-invalid"] === "true") &&
            states.invalidRing,
          state.checked && states.keyChecked,
          state.disabled && states.disabled,
          xstyle,
        ],
        { className, style },
      )}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        {...stateStyles((state) => [
          styles.indicator,
          (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
            styles.indicatorHidden,
        ])}
      />
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem, radioGroupStyles }
