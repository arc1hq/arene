"use client"

import { use, useRef } from "react"
import type { ChangeEvent, ComponentProps, CSSProperties, KeyboardEvent, MouseEvent } from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown"

import { FieldStateContext, isInvalid } from "@ui/lib/field-state"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { states } from "@ui/theme/states"
import { color, duration, ease, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const readOnlyKeys = new Set(["Tab", "Shift", "Escape"])

const styles = stylex.create({
  wrapper: {
    position: "relative",
    display: "inline-flex",
    width: "fit-content",
    minWidth: 0,
  },
  select: {
    appearance: "none",
    width: "100%",
    minWidth: 0,
    height: space.s8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: "solid",
    paddingInlineStart: space.s2_5,
    paddingInlineEnd: `calc(${space.s2} + ${space.s4} + ${space.s1_5})`,
    paddingBlock: 0,
    fontSize: { default: text.base, [breakpoints.md]: text.sm },
    lineHeight: { default: leading.base, [breakpoints.md]: leading.sm },
    color: color.foreground,
    cursor: "default",
    transitionProperty: "color, background-color, border-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  icon: {
    position: "absolute",
    insetBlockStart: "50%",
    insetInlineEnd: space.s2,
    width: "var(--arene-native-select-icon-size)",
    height: "var(--arene-native-select-icon-size)",
    translate: "0 -50%",
    pointerEvents: "none",
    userSelect: "none",
    color: color.mutedForeground,
  },
})

const sizes = stylex.create({
  default: { "--arene-native-select-icon-size": space.s4 },
  sm: { "--arene-native-select-icon-size": space.s3_5 },
})

const selectSizes = stylex.create({
  default: { height: space.s8 },
  sm: {
    height: space.s7,
    borderRadius: radius.md,
    paddingInlineEnd: `calc(${space.s2} + ${space.s3_5} + ${space.s1_5})`,
    fontSize: { default: text.base, [breakpoints.md]: text.compact },
    lineHeight: { default: leading.base, [breakpoints.md]: leading.compact },
  },
})

type NativeSelectSize = keyof typeof sizes

const nativeSelectStyles = {
  wrapper: styles.wrapper,
  base: [styles.select, states.focusRing, states.fieldSurface],
  sizes: selectSizes,
  icon: styles.icon,
  readOnly: states.fieldReadOnly,
  invalid: states.invalidRing,
  disabled: states.disabled,
}

type Overrides = { xstyle?: StyleXStyles; className?: string; style?: CSSProperties }

type NativeSelectProps = Omit<
  ComponentProps<"select">,
  "className" | "style" | "size" | "multiple"
> &
  Overrides & {
    size?: NativeSelectSize
    readOnly?: boolean
  }

function NativeSelectHost({
  ref,
  size = "default",
  readOnly = false,
  disabled = false,
  "aria-invalid": ariaInvalid,
  xstyle,
  className,
  style,
  onChange,
  onKeyDown,
  onMouseDown,
  onFocus,
  ...props
}: NativeSelectProps) {
  const fieldState = use(FieldStateContext)
  const committed = useRef<string | null>(null)
  const invalid = isInvalid(ariaInvalid, fieldState)
  const wrapper = stylex.props(styles.wrapper, sizes[size], disabled && states.disabled, xstyle)

  return (
    <div
      data-slot="native-select-wrapper"
      data-size={size}
      {...wrapper}
      className={clsx(wrapper.className, className)}
      style={{ ...wrapper.style, ...style }}
    >
      <select
        data-slot="native-select"
        data-size={size}
        ref={ref}
        {...props}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-readonly={readOnly || undefined}
        onFocus={(event) => {
          committed.current = event.currentTarget.value
          onFocus?.(event)
        }}
        onMouseDown={(event: MouseEvent<HTMLSelectElement>) => {
          if (readOnly) {
            event.preventDefault()
            event.currentTarget.focus()
          }
          onMouseDown?.(event)
        }}
        onKeyDown={(event: KeyboardEvent<HTMLSelectElement>) => {
          if (readOnly && !readOnlyKeys.has(event.key)) event.preventDefault()
          onKeyDown?.(event)
        }}
        onChange={(event: ChangeEvent<HTMLSelectElement>) => {
          if (readOnly && committed.current !== null) {
            event.currentTarget.value = committed.current
            return
          }
          onChange?.(event)
        }}
        {...stylex.props(
          styles.select,
          states.focusRing,
          states.fieldSurface,
          selectSizes[size],
          readOnly && states.fieldReadOnly,
          invalid && states.invalidRing,
        )}
      />
      <CaretDownIcon
        data-slot="native-select-icon"
        aria-hidden="true"
        {...stylex.props(styles.icon)}
      />
    </div>
  )
}

function NativeSelect(props: NativeSelectProps) {
  const field = use(FieldStateContext)
  if (!field) return <NativeSelectHost {...props} />
  return (
    <FieldPrimitive.Control
      value={props.value as string | undefined}
      defaultValue={props.defaultValue as string | undefined}
      name={props.name}
      disabled={props.disabled}
      render={<NativeSelectHost {...props} disabled={field.disabled || props.disabled} />}
    />
  )
}

type NativeSelectOptionProps = Omit<ComponentProps<"option">, "className" | "style"> & Overrides

function NativeSelectOption({ xstyle, className, style, ...props }: NativeSelectOptionProps) {
  const sx = stylex.props(xstyle)
  return (
    <option
      data-slot="native-select-option"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type NativeSelectOptGroupProps = Omit<ComponentProps<"optgroup">, "className" | "style"> & Overrides

function NativeSelectOptGroup({ xstyle, className, style, ...props }: NativeSelectOptGroupProps) {
  const sx = stylex.props(xstyle)
  return (
    <optgroup
      data-slot="native-select-optgroup"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

export {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
  nativeSelectStyles,
  type NativeSelectOptGroupProps,
  type NativeSelectOptionProps,
  type NativeSelectProps,
  type NativeSelectSize,
}
