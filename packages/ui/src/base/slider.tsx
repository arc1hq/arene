"use client"

import type { CSSProperties } from "react"
import { use } from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"

import { FieldStateContext, isInvalid } from "@ui/lib/field-state"
import { useFocusVisible } from "@ui/lib/focus-visible"
import { stateStyles } from "@ui/lib/state-styles"
import { states } from "@ui/theme/states"
import { color, duration, ease, radius, shadow, space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: {
    width: "100%",
  },
  rootVertical: {
    width: null,
    height: "100%",
  },
  control: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    width: "100%",
    touchAction: "none",
    userSelect: "none",
  },
  controlVertical: {
    flexDirection: "column",
    width: "auto",
    height: "100%",
    minHeight: "10rem",
  },
  track: {
    position: "relative",
    flexGrow: 1,
    width: "100%",
    height: space.s1,
    overflow: "hidden",
    borderRadius: radius.full,
    backgroundColor: color.muted,
    boxShadow: shadow.groove,
  },
  trackVertical: {
    width: space.s1,
    height: "100%",
  },
  range: {
    backgroundColor: color.primary,
  },
  thumb: {
    width: space.s3,
    height: space.s3,
    borderRadius: radius.full,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: {
      default: color.thumbEdge,
      "@media (hover: hover)": { default: color.thumbEdge, ":hover": color.thumbHoverEdge },
    },
    backgroundColor: color.thumbBg,
    backgroundImage: `linear-gradient(to bottom, transparent, ${color.thumbShade})`,
    backgroundOrigin: "border-box",
    outlineStyle: "none",
    boxShadow: shadow.thumb,
    transitionProperty: "border-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
    "::after": {
      content: '""',
      position: "absolute",
      inset: `calc(-1 * ${space.s2})`,
    },
  },
  thumbRing: { borderColor: color.ring, boxShadow: `${shadow.thumb}, ${shadow.ring}` },
})

const sliderStyles = {
  base: styles.root,
  vertical: styles.rootVertical,
  control: styles.control,
  controlVertical: styles.controlVertical,
  disabled: states.disabled,
  track: styles.track,
  trackVertical: styles.trackVertical,
  range: styles.range,
  thumb: styles.thumb,
  thumbRing: [states.ring, styles.thumbRing],
}

type StateOverrides = { xstyle?: StyleXStyles; style?: CSSProperties; className?: string }

type SliderProps<Value extends number | readonly number[]> = Omit<
  SliderPrimitive.Root.Props<Value>,
  "className" | "style"
> &
  StateOverrides &
  Pick<SliderPrimitive.Thumb.Props, "getAriaLabel">

function Slider<Value extends number | readonly number[]>({
  xstyle,
  style,
  className,
  value,
  defaultValue,
  getAriaLabel,
  ...props
}: SliderProps<Value>) {
  const count = Array.isArray(value)
    ? value.length
    : Array.isArray(defaultValue)
      ? defaultValue.length
      : 1

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      value={value}
      defaultValue={defaultValue}
      thumbAlignment="edge"
      {...props}
      {...stateStyles(
        (state) => [styles.root, state.orientation === "vertical" && styles.rootVertical, xstyle],
        { className, style },
      )}
    >
      <SliderPrimitive.Control
        data-slot="slider-control"
        {...stateStyles((state) => [
          styles.control,
          state.orientation === "vertical" && styles.controlVertical,
          state.disabled && states.disabled,
        ])}
      >
        <SliderPrimitive.Track
          data-slot="slider-track"
          {...stateStyles((state) => [
            styles.track,
            state.orientation === "vertical" && styles.trackVertical,
          ])}
        >
          <SliderPrimitive.Indicator data-slot="slider-range" {...stylex.props(styles.range)} />
        </SliderPrimitive.Track>
        {Array.from({ length: count }, (_, index) => (
          <SliderThumb
            key={index}
            index={index}
            invalid={isInvalid(props["aria-invalid"])}
            aria-label={props["aria-label"]}
            getAriaLabel={getAriaLabel}
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

type SliderThumbProps = Pick<SliderPrimitive.Thumb.Props, "aria-label" | "getAriaLabel"> & {
  index: number
  invalid: boolean
}

function SliderThumb({ index, invalid, ...props }: SliderThumbProps) {
  const fieldState = use(FieldStateContext)
  const { focusVisible, setFocusVisible, focusProps } = useFocusVisible()

  return (
    <SliderPrimitive.Thumb
      data-slot="slider-thumb"
      data-focus-visible={focusVisible ? "" : undefined}
      index={index}
      {...props}
      {...focusProps}
      onKeyDown={() => setFocusVisible(true)}
      {...stateStyles((state) => [
        styles.thumb,
        (state.valid === false || fieldState?.valid === false || invalid) && states.invalidRing,
        (focusVisible || (state.dragging && state.activeThumbIndex === index)) && [
          states.ring,
          styles.thumbRing,
        ],
      ])}
    />
  )
}

export { Slider, sliderStyles, type SliderProps }
