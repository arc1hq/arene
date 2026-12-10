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
import { gapStyles, type SpacingStep } from "@ui/lib/spacing"
import { stateStyles } from "@ui/lib/state-styles"
import { states } from "@ui/theme/states"
import { color } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: { display: "flex", width: "fit-content", alignItems: "stretch" },
  vertical: { flexDirection: "column" },
  segmented: { color: color.mutedForeground },
})
const toggleGroupStyles = {
  base: styles.root,
  vertical: styles.vertical,
  spacing: gapStyles,
  segmented: [states.well, styles.segmented],
  segmentedSizes: { sm: states.wellSm, default: null, lg: null },
}

type ToggleGroupProps<Value extends string> = Omit<
  ToggleGroupPrimitive.Props<Value>,
  "className" | "style"
> & {
  variant?: ToggleVariant
  size?: ToggleSize
  spacing?: SpacingStep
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
              gapStyles[spacing],
              segmented && states.well,
              segmented && size === "sm" && states.wellSm,
              segmented && styles.segmented,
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

export { ToggleGroup, ToggleGroupItem, toggleGroupStyles, type ToggleGroupProps }
