"use client"

import { use, type CSSProperties } from "react"
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check"
import { MinusIcon } from "@phosphor-icons/react/dist/csr/Minus"

import { stateStyles } from "@ui/lib/state-styles"
import { FieldStateContext } from "@ui/lib/field-state"
import { states } from "@ui/theme/states"
import { duration, ease, radius, space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: space.s4,
    height: space.s4,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderStyle: "solid",
    transitionProperty: "color, background-color, border-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
    "--carbon-icon-size": space.s3_5,
    "::after": {
      content: '""',
      position: "absolute",
      insetInline: `calc(-1 * ${space.s3})`,
      insetBlock: `calc(-1 * ${space.s2})`,
    },
  },
  indicator: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transitionProperty: "opacity, transform",
    transitionDuration: {
      default: duration.color,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.standard,
  },
  indicatorHidden: { opacity: 0, transform: "scale(0.6)" },
})

const checkboxStyles = {
  root: styles.root,
  indicator: styles.indicator,
  indicatorHidden: styles.indicatorHidden,
  choice: states.choice,
  checked: states.choiceChecked,
  disabled: states.disabled,
  invalid: states.invalidRing,
}

type CheckboxProps = Omit<CheckboxPrimitive.Root.Props, "className" | "style"> & {
  xstyle?: StyleXStyles
  style?: CSSProperties
  className?: string
}

function Checkbox({ xstyle, style, className, indeterminate, ...props }: CheckboxProps) {
  const fieldState = use(FieldStateContext)
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      indeterminate={indeterminate}
      {...props}
      {...stateStyles(
        (state) => [
          styles.root,
          states.choice,
          states.focusRing,
          (state.valid === false ||
            fieldState?.valid === false ||
            props["aria-invalid"] === true ||
            props["aria-invalid"] === "true") &&
            states.invalidRing,
          (state.checked || state.indeterminate) && states.choiceChecked,
          state.disabled && states.disabled,
          xstyle,
        ],
        { className, style, hook: "carbon-icons" },
      )}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        {...stateStyles((state) => [
          styles.indicator,
          (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
            styles.indicatorHidden,
        ])}
        render={(indicatorProps, state) => (
          <span {...indicatorProps}>
            {state.indeterminate ? (
              <MinusIcon aria-hidden="true" />
            ) : (
              <CheckIcon aria-hidden="true" />
            )}
          </span>
        )}
      />
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox, checkboxStyles }
