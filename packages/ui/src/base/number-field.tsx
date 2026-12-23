"use client"

import { createContext, use, type CSSProperties, type ComponentProps } from "react"
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar"
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { ArrowsLeftRightIcon } from "@phosphor-icons/react/dist/csr/ArrowsLeftRight"
import { MinusIcon } from "@phosphor-icons/react/dist/csr/Minus"
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus"

import { InputGroupContext, inputStyles, type InputSize } from "@ui/base/input"
import { InputGroup, InputGroupButton } from "@ui/base/input-group"
import { FieldStateContext, isInvalid } from "@ui/lib/field-state"
import { stateStyles } from "@ui/lib/state-styles"
import { states } from "@ui/theme/states"
import { color, space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: { display: "flex", flexDirection: "column", gap: space.s2 },
  group: { color: color.foreground, flexWrap: "nowrap", paddingInline: space.s1 },
  input: { textAlign: "center", fontVariantNumeric: "tabular-nums" },
  undim: { opacity: 1 },
  scrubArea: {
    display: "inline-flex",
    width: "fit-content",
    cursor: "ew-resize",
    userSelect: "none",
  },
  verticalScrub: { cursor: "ns-resize" },
  inertScrub: { cursor: "default" },
  cursor: { "--arene-icon-size": space.s5 },
})
const numberFieldStyles = {
  base: styles.root,
  group: styles.group,
  input: [inputStyles.base, styles.input],
  sizes: inputStyles.sizes,
  readOnly: inputStyles.readOnly,
  invalid: inputStyles.invalid,
  disabled: inputStyles.disabled,
  scrubArea: styles.scrubArea,
  scrubAreaVertical: styles.verticalScrub,
  scrubAreaInert: styles.inertScrub,
  scrubAreaCursor: styles.cursor,
}

const NumberFieldSizeContext = createContext<InputSize>("default")

type Overrides = { xstyle?: StyleXStyles; className?: string; style?: CSSProperties }

type NumberFieldProps = Omit<NumberFieldPrimitive.Root.Props, "className" | "style"> &
  Overrides & { size?: InputSize }

function NumberField({ size = "default", xstyle, className, style, ...props }: NumberFieldProps) {
  return (
    <NumberFieldSizeContext value={size}>
      <NumberFieldPrimitive.Root
        data-slot="number-field"
        data-size={size}
        {...props}
        {...stateStyles(() => [styles.root, xstyle], { className, style })}
      />
    </NumberFieldSizeContext>
  )
}

type NumberFieldGroupProps = Omit<NumberFieldPrimitive.Group.Props, "className" | "style"> &
  Overrides

function NumberFieldGroup({ render, xstyle, ...props }: NumberFieldGroupProps) {
  const size = use(NumberFieldSizeContext)
  return (
    <NumberFieldPrimitive.Group
      data-slot="number-field-group"
      {...props}
      render={(groupProps, state) => (
        <InputGroup
          {...groupProps}
          size={size}
          disabled={state.disabled}
          invalid={state.valid === false}
          readOnly={state.readOnly}
          xstyle={[styles.group, xstyle]}
          render={typeof render === "function" ? (props) => render(props, state) : render}
        />
      )}
    />
  )
}

type NumberFieldInputProps = Omit<NumberFieldPrimitive.Input.Props, "className" | "style"> &
  Overrides

function NumberFieldInput({ xstyle, className, style, ...props }: NumberFieldInputProps) {
  const group = use(InputGroupContext)
  const field = use(FieldStateContext)
  const rootSize = use(NumberFieldSizeContext)
  const size = group?.size ?? rootSize
  return (
    <NumberFieldPrimitive.Input
      data-slot={group ? "input-group-control" : "number-field-input"}
      data-size={size}
      {...props}
      {...stateStyles(
        (state) => [
          inputStyles.base,
          inputStyles.sizes[size],
          !group && state.readOnly && inputStyles.readOnly,
          !group && isInvalid(props["aria-invalid"], state, field) && states.invalidRing,
          !group && state.disabled && states.disabled,
          group && inputStyles.inGroup,
          group && inputStyles.inGroupSizes[size],
          styles.input,
          xstyle,
        ],
        { className, style },
      )}
    />
  )
}

type StepperProps = Omit<NumberFieldPrimitive.Increment.Props, "className" | "style"> &
  Overrides &
  Pick<ComponentProps<typeof InputGroupButton>, "variant" | "size">
function NumberFieldStepper({
  primitive: Primitive,
  render,
  children,
  xstyle,
  variant = "ghost",
  nativeButton = true,
  size = "icon-xs",
  ...props
}: StepperProps & { primitive: typeof NumberFieldPrimitive.Increment }) {
  const group = use(InputGroupContext)
  return (
    <Primitive
      {...props}
      nativeButton={nativeButton}
      render={(buttonProps, state) => (
        <InputGroupButton
          {...buttonProps}
          disabled={state.disabled || state.readOnly}
          focusableWhenDisabled
          nativeButton={nativeButton}
          variant={variant}
          size={size}
          xstyle={[group?.disabled && styles.undim, xstyle]}
          render={typeof render === "function" ? (props) => render(props, state) : render}
        >
          {children}
        </InputGroupButton>
      )}
    />
  )
}
function NumberFieldDecrement({ children, ...props }: StepperProps) {
  return (
    <NumberFieldStepper
      primitive={NumberFieldPrimitive.Decrement}
      data-slot="number-field-decrement"
      aria-label="Decrease"
      {...props}
    >
      {children ?? <MinusIcon aria-hidden="true" />}
    </NumberFieldStepper>
  )
}
function NumberFieldIncrement({ children, ...props }: StepperProps) {
  return (
    <NumberFieldStepper
      primitive={NumberFieldPrimitive.Increment}
      data-slot="number-field-increment"
      aria-label="Increase"
      {...props}
    >
      {children ?? <PlusIcon aria-hidden="true" />}
    </NumberFieldStepper>
  )
}
function NumberFieldToolbarInput({
  focusableWhenDisabled = true,
  ...props
}: NumberFieldInputProps & { focusableWhenDisabled?: boolean }) {
  return (
    <ToolbarPrimitive.Input
      disabled={props.disabled}
      focusableWhenDisabled={focusableWhenDisabled}
      render={<NumberFieldInput {...props} />}
    />
  )
}

function NumberFieldScrubArea({
  direction = "horizontal",
  xstyle,
  className,
  style,
  ...props
}: Omit<NumberFieldPrimitive.ScrubArea.Props, "className" | "style"> & Overrides) {
  return (
    <NumberFieldPrimitive.ScrubArea
      data-slot="number-field-scrub-area"
      direction={direction}
      {...props}
      {...stateStyles(
        (state) => [
          styles.scrubArea,
          direction === "vertical" && styles.verticalScrub,
          (state.disabled || state.readOnly) && styles.inertScrub,
          xstyle,
        ],
        { className, style },
      )}
    />
  )
}
function NumberFieldScrubAreaCursor({
  children,
  xstyle,
  className,
  style,
  ...props
}: Omit<NumberFieldPrimitive.ScrubAreaCursor.Props, "className" | "style"> & Overrides) {
  return (
    <NumberFieldPrimitive.ScrubAreaCursor
      data-slot="number-field-scrub-area-cursor"
      {...props}
      {...stateStyles(() => [styles.cursor, xstyle], { className, style, hook: "arene-icons" })}
    >
      {children ?? <ArrowsLeftRightIcon aria-hidden="true" />}
    </NumberFieldPrimitive.ScrubAreaCursor>
  )
}

export {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldToolbarInput,
  NumberFieldIncrement,
  NumberFieldDecrement,
  NumberFieldScrubArea,
  NumberFieldScrubAreaCursor,
  numberFieldStyles,
  type NumberFieldGroupProps,
  type NumberFieldInputProps,
  type NumberFieldProps,
}
