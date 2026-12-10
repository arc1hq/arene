"use client"

import type { ComponentProps, CSSProperties } from "react"
import { createContext, use } from "react"
import { useRender } from "@base-ui/react/use-render"
import { OTPField } from "@base-ui/react/otp-field"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { MinusIcon } from "@phosphor-icons/react/dist/csr/Minus"

import { stateStyles } from "@ui/lib/state-styles"
import { FieldStateContext, isInvalid } from "@ui/lib/field-state"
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

type InputOTPLabels = { slot: (position: number, length: number) => string }

const defaultInputOTPLabels: InputOTPLabels = {
  slot: (position, length) => `Character ${position} of ${length}`,
}

const InputOTPContext = createContext<{
  invalid: boolean
  size: InputOTPSize
  labels: InputOTPLabels
} | null>(null)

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
  groupSm: { borderRadius: radius.md },
  slot: {
    minWidth: 0,
    textAlign: "center",
    color: color.foreground,
    borderStyle: "solid",
    borderWidth: 1,
    borderRadius: "var(--arene-otp-radius)",
    position: "relative",
    zIndex: { default: null, ":focus-visible": layer.raised },
    transitionProperty: "color, background-color, border-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  slotJoined: {
    borderInlineStartWidth: { default: 0, ":first-child": 1 },
    borderStartStartRadius: { default: 0, ":first-child": "var(--arene-otp-radius)" },
    borderEndStartRadius: { default: 0, ":first-child": "var(--arene-otp-radius)" },
    borderStartEndRadius: { default: 0, ":last-child": "var(--arene-otp-radius)" },
    borderEndEndRadius: { default: 0, ":last-child": "var(--arene-otp-radius)" },
    boxShadow: { default: "none", ":focus-visible": shadow.fieldFocus },
  },
  readOnlyJoined: { boxShadow: "none" },
  separator: {
    display: "flex",
    alignItems: "center",
    alignSelf: "center",
    color: color.mutedForeground,
    "--arene-icon-size": space.s4,
  },
})

const sizes = stylex.create({
  default: {
    width: space.s8,
    height: space.s8,
    fontSize: text.sm,
    lineHeight: leading.sm,
    "--arene-otp-radius": radius.lg,
  },
  sm: {
    width: space.s7,
    height: space.s7,
    fontSize: text.compact,
    lineHeight: leading.compact,
    "--arene-otp-radius": radius.md,
  },
})

type InputOTPSize = keyof typeof sizes

const inputOTPStyles = {
  base: styles.root,
  disabled: states.disabled,
  group: styles.group,
  groupSizes: { default: null, sm: styles.groupSm },
  slot: [styles.slot, states.focusRing, states.fieldSurface],
  sizes,
  slotJoined: styles.slotJoined,
  slotReadOnly: states.fieldReadOnly,
  slotInvalid: states.invalidRing,
  separator: styles.separator,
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
  const size = use(InputOTPContext)?.size
  const sx = stylex.props(styles.group, size === "sm" && styles.groupSm, xstyle)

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
  render,
  style,
  xstyle,
  className,
  ...props
}: InputOTPSlotProps) {
  const fieldState = use(FieldStateContext)
  const joined = use(InputOTPGroupContext)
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
          joined && styles.slotJoined,
          state.readOnly && states.fieldReadOnly,
          joined && state.readOnly && styles.readOnlyJoined,
          (invalid || isInvalid(undefined, state, fieldState)) && states.invalidRing,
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
      {children ?? <MinusIcon aria-hidden="true" />}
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
