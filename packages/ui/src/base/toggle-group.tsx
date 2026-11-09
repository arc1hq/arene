"use client"

import { use, type CSSProperties } from "react"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"

import { ButtonGroupContext } from "@ui/base/button"
import {
  Toggle,
  ToggleGroupContext,
  type ToggleProps,
  type ToggleSize,
  type ToggleVariant,
} from "@ui/base/toggle"
import { stateStyles } from "@ui/lib/state-styles"
import { states } from "@ui/theme/states"
import { color, radius, space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: { display: "flex", width: "fit-content", alignItems: "stretch" },
  vertical: { flexDirection: "column" },
  segmented: {
    "--carbon-toggle-group-radius": radius.lg,
    borderRadius: "var(--carbon-toggle-group-radius)",
    padding: "3px",
    color: color.mutedForeground,
  },
})
const spacingStyles = stylex.create({
  0: { gap: space.s0 },
  0.5: { gap: space.s0_5 },
  1: { gap: space.s1 },
  1.5: { gap: space.s1_5 },
  2: { gap: space.s2 },
  3: { gap: space.s3 },
  4: { gap: space.s4 },
  5: { gap: space.s5 },
  6: { gap: space.s6 },
  8: { gap: space.s8 },
  10: { gap: space.s10 },
  12: { gap: space.s12 },
})
const toggleGroupStyles = {
  root: styles.root,
  vertical: styles.vertical,
  spacing: spacingStyles,
  segmented: [states.well, styles.segmented],
}

type ToggleGroupProps<Value extends string> = Omit<
  ToggleGroupPrimitive.Props<Value>,
  "className" | "style"
> & {
  variant?: ToggleVariant
  size?: ToggleSize
  spacing?: keyof typeof spacingStyles
  xstyle?: StyleXStyles
  className?: string
  style?: CSSProperties
}

function ToggleGroup<Value extends string = string>({
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  children,
  xstyle,
  className,
  style,
  ...props
}: ToggleGroupProps<Value>) {
  const parent = use(ToggleGroupContext)
  const segments = spacing === 0 && (variant ?? "default") === "default"
  const segmented = segments && !parent?.onWell
  const onWell = segments || !!parent?.onWell
  return (
    <ToggleGroupContext value={{ variant, size, onWell, segmented }}>
      <ButtonGroupContext value={spacing === 0 && !segments ? { orientation } : null}>
        <ToggleGroupPrimitive
          data-slot="toggle-group"
          data-variant={variant ?? "default"}
          data-size={size ?? "default"}
          data-spacing={spacing}
          data-orientation={orientation}
          orientation={orientation}
          {...props}
          {...stateStyles(
            (state) => [
              styles.root,
              state.orientation === "vertical" && styles.vertical,
              spacingStyles[spacing],
              segmented && [states.well, styles.segmented],
              xstyle,
            ],
            { className, style },
          )}
        >
          {children}
        </ToggleGroupPrimitive>
      </ButtonGroupContext>
    </ToggleGroupContext>
  )
}

function ToggleGroupItem<Value extends string = string>(props: ToggleProps<Value>) {
  return <Toggle data-slot="toggle-group-item" {...props} />
}

export { ToggleGroup, ToggleGroupItem, toggleGroupStyles }
