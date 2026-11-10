"use client"

import type { CSSProperties } from "react"
import { stateStyles } from "@ui/lib/state-styles"
import { useRender } from "@base-ui/react/use-render"
import { createContext, use } from "react"
import { OTPField } from "@base-ui/react/otp-field"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { MinusIcon } from "@phosphor-icons/react/dist/csr/Minus"

import { FieldStateContext } from "@ui/lib/field-state"
import { states } from "@ui/theme/states"
import {
  color,
  duration,
  ease,
  layer,
  leading,
  radius,
  shadow,
  space,
  text,
} from "@ui/theme/tokens.stylex"

const InputOTPContext = createContext<{ invalid: boolean } | null>(null)

const InputOTPGroupContext = createContext<boolean>(false)

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: space.s2,
  },
  group: {
    display: "flex",
    alignItems: "center",
    borderRadius: radius.lg,
    boxShadow: shadow.field,
  },
  slot: {
    width: space.s8,
    height: space.s8,
    minWidth: 0,
    textAlign: "center",
    color: color.foreground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    borderStyle: "solid",
    borderWidth: 1,
    borderRadius: radius.lg,
    position: "relative",
    zIndex: { default: null, ":focus-visible": layer.raised },
    transitionProperty: "color, background-color, border-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  slotJoined: {
    borderInlineStartWidth: { default: 0, ":first-child": 1 },
    borderStartStartRadius: { default: 0, ":first-child": radius.lg },
    borderEndStartRadius: { default: 0, ":first-child": radius.lg },
    borderStartEndRadius: { default: 0, ":last-child": radius.lg },
    borderEndEndRadius: { default: 0, ":last-child": radius.lg },
    boxShadow: { default: "none", ":focus-visible": shadow.fieldFocus },
  },
  separator: {
    display: "flex",
    alignItems: "center",
    alignSelf: "center",
    color: color.mutedForeground,
    "--carbon-icon-size": space.s4,
  },
})

const inputOTPStyles = {
  base: styles.root,
  disabled: states.disabled,
  group: styles.group,
  slot: [styles.slot, states.focusRing, states.fieldSurface],
  slotJoined: styles.slotJoined,
  slotInvalid: states.invalidRing,
  separator: styles.separator,
}

type Overrides = { xstyle?: StyleXStyles; className?: string }

type InputOTPProps = Omit<OTPField.Root.Props, "className" | "style"> &
  Overrides & {
    style?: CSSProperties
    invalid?: boolean
  }

function InputOTP({
  invalid = false,
  disabled,
  xstyle,
  className,
  style,
  ...props
}: InputOTPProps) {
  return (
    <InputOTPContext value={{ invalid }}>
      <OTPField.Root
        data-slot="input-otp"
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

function InputOTPGroup({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"div"> & Overrides) {
  const sx = stylex.props(styles.group, xstyle)

  return (
    <InputOTPGroupContext value>
      {useRender({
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
      })}
    </InputOTPGroupContext>
  )
}

type InputOTPSlotProps = Omit<OTPField.Input.Props, "className" | "style"> &
  Overrides & { style?: CSSProperties }

function InputOTPSlot({
  "aria-invalid": ariaInvalid,
  style,
  xstyle,
  className,
  ...props
}: InputOTPSlotProps) {
  const fieldState = use(FieldStateContext)
  const joined = use(InputOTPGroupContext)
  const invalid =
    (use(InputOTPContext)?.invalid ?? false) || (ariaInvalid != null && ariaInvalid !== false)

  return (
    <OTPField.Input
      data-slot="input-otp-slot"
      {...props}
      aria-invalid={invalid || undefined}
      {...stateStyles(
        (state) => [
          styles.slot,
          states.focusRing,
          states.fieldSurface,
          joined && styles.slotJoined,
          (state.valid === false || fieldState?.valid === false || invalid) && states.invalidRing,
          xstyle,
        ],
        { className, style },
      )}
    />
  )
}

type InputOTPSeparatorProps = Omit<OTPField.Separator.Props, "className"> & Overrides

function InputOTPSeparator({ xstyle, className, children, ...props }: InputOTPSeparatorProps) {
  const sx = stylex.props(styles.separator, xstyle)

  return (
    <OTPField.Separator
      data-slot="input-otp-separator"
      {...sx}
      {...props}
      className={clsx("carbon-icons", sx.className, className)}
    >
      {children ?? <MinusIcon aria-hidden="true" />}
    </OTPField.Separator>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot, inputOTPStyles }
