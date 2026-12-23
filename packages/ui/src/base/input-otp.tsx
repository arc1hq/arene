"use client"

import type { ComponentProps, CSSProperties } from "react"
import { createContext, use } from "react"
import { useRender } from "@base-ui/react/use-render"
import { OTPField } from "@base-ui/react/otp-field"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { stateStyles } from "@ui/lib/state-styles"
import { FieldStateContext, isInvalid } from "@ui/lib/field-state"
import { states } from "@ui/theme/states"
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

type InputOTPLabels = { slot: (position: number, length: number) => string }

const defaultInputOTPLabels: InputOTPLabels = {
  slot: (position, length) => `Character ${position} of ${length}`,
}

const InputOTPContext = createContext<{
  invalid: boolean
  size: InputOTPSize
  labels: InputOTPLabels
} | null>(null)

const styles = stylex.create({
  root: { display: "flex", alignItems: "center", gap: space.s2_5 },
  group: { display: "flex", alignItems: "center", gap: space.s1_5 },
  slot: {
    minWidth: 0,
    textAlign: "center",
    color: color.foreground,
    fontVariantNumeric: "tabular-nums",
    borderStyle: "solid",
    borderWidth: 1,
    borderRadius: radius.lg,
    transitionProperty: "color, background-color, border-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  slotInvalid: {
    boxShadow: { default: shadow.field, ":focus-visible": shadow.ringInvalid },
  },
  separator: {
    alignSelf: "center",
    flexShrink: 0,
    color: color.mutedForeground,
    "--arene-icon-size": space.s4,
  },
  dash: {
    display: "block",
    width: space.s2,
    height: 2,
    borderRadius: radius.full,
    backgroundColor: `color-mix(in oklab, ${color.mutedForeground} 50%, transparent)`,
  },
})

const sizes = stylex.create({
  default: {
    width: space.s9,
    height: space.s9,
    fontSize: text.base,
    lineHeight: leading.base,
  },
  sm: {
    width: space.s7,
    height: space.s7,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
})

type InputOTPSize = keyof typeof sizes

const inputOTPStyles = {
  base: styles.root,
  disabled: states.disabled,
  group: styles.group,
  slot: [styles.slot, states.focusRing, states.fieldSurface],
  sizes,
  slotReadOnly: states.fieldReadOnly,
  slotInvalid: [states.invalidRing, styles.slotInvalid],
  separator: styles.separator,
  dash: styles.dash,
}

type Overrides = { xstyle?: StyleXStyles; className?: string }

type InputOTPProps = Omit<OTPField.Root.Props, "className" | "style"> &
  Overrides & {
    style?: CSSProperties
    size?: InputOTPSize
    invalid?: boolean
    labels?: Partial<InputOTPLabels>
  }

function InputOTP({
  size = "default",
  invalid = false,
  labels,
  disabled,
  xstyle,
  className,
  style,
  ...props
}: InputOTPProps) {
  return (
    <InputOTPContext value={{ invalid, size, labels: { ...defaultInputOTPLabels, ...labels } }}>
      <OTPField.Root
        data-slot="input-otp"
        data-size={size}
        disabled={disabled}
        {...props}
        {...stateStyles((state) => [styles.root, state.disabled && states.disabled, xstyle], {
          className,
          style,
        })}
      />
    </InputOTPContext>
  )
}

type InputOTPGroupProps = useRender.ComponentProps<"div"> & Overrides

function InputOTPGroup({ render, ref, style, xstyle, className, ...props }: InputOTPGroupProps) {
  const sx = stylex.props(styles.group, xstyle)

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "input-otp-group",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type InputOTPSlotProps = Omit<OTPField.Input.Props, "className" | "style"> &
  Overrides & { style?: CSSProperties }

function InputOTPSlot({
  "aria-invalid": ariaInvalid,
  render,
  style,
  xstyle,
  className,
  ...props
}: InputOTPSlotProps) {
  const fieldState = use(FieldStateContext)
  const root = use(InputOTPContext)
  const invalid = (root?.invalid ?? false) || isInvalid(ariaInvalid)
  const { slot } = root?.labels ?? defaultInputOTPLabels

  return (
    <OTPField.Input
      data-slot="input-otp-slot"
      {...props}
      aria-invalid={invalid || undefined}
      render={(inputProps, state) => {
        const named =
          inputProps["aria-label"] != null ||
          props["aria-labelledby"] != null ||
          (state.index === 0 && inputProps["aria-labelledby"] != null)
        const slotProps = named
          ? inputProps
          : {
              ...inputProps,
              "aria-label": slot(state.index + 1, state.length),
              "aria-labelledby": undefined,
            }
        return typeof render === "function" ? (
          render(slotProps, state)
        ) : (
          <SlotElement render={render} {...slotProps} />
        )
      }}
      {...stateStyles(
        (state) => [
          styles.slot,
          states.focusRing,
          states.fieldSurface,
          sizes[root?.size ?? "default"],
          state.readOnly && states.fieldReadOnly,
          (invalid || isInvalid(undefined, state, fieldState)) && [
            states.invalidRing,
            styles.slotInvalid,
          ],
          xstyle,
        ],
        { className, style },
      )}
    />
  )
}

function SlotElement({
  render,
  ref,
  ...props
}: ComponentProps<"input"> & { render?: useRender.RenderProp }) {
  return useRender({ defaultTagName: "input", render, ref, props })
}

type InputOTPSeparatorProps = Omit<OTPField.Separator.Props, "className" | "style"> &
  Overrides & { style?: CSSProperties }

function InputOTPSeparator({
  xstyle,
  className,
  style,
  children,
  ...props
}: InputOTPSeparatorProps) {
  const sx = stylex.props(styles.separator, xstyle)

  return (
    <OTPField.Separator
      data-slot="input-otp-separator"
      {...sx}
      {...props}
      className={clsx("arene-icons", sx.className, className)}
      style={{ ...sx.style, ...style }}
    >
      {children ?? (
        <span
          aria-hidden="true"
          data-slot="input-otp-separator-dash"
          {...stylex.props(styles.dash)}
        />
      )}
    </OTPField.Separator>
  )
}

export {
  defaultInputOTPLabels,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  inputOTPStyles,
  type InputOTPGroupProps,
  type InputOTPLabels,
  type InputOTPProps,
  type InputOTPSize,
  type InputOTPSlotProps,
}
