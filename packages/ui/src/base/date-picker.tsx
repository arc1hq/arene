"use client"

import { use, useId, useRef, type CSSProperties, type ReactNode } from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { CalendarBlankIcon } from "@phosphor-icons/react/dist/csr/CalendarBlank"

import { focusableDay } from "@ui/base/calendar"
import { PopoverContent } from "@ui/base/popover"
import { selectStyles } from "@ui/base/select"
import { FieldStateContext, isInvalid } from "@ui/lib/field-state"
import { stateStyles } from "@ui/lib/state-styles"
import { color, space, width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  trigger: { minWidth: width.narrow, justifyContent: "flex-start", gap: space.s2 },
  icon: { display: "flex", color: color.mutedForeground },
  value: {
    display: "block",
    flexGrow: 1,
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    textAlign: "start",
  },
  content: { width: "auto", padding: 0, gap: 0 },
})

type Overrides = { xstyle?: StyleXStyles; className?: string }

type StateOverrides = Overrides & { style?: CSSProperties }

type DatePickerProps<Payload> = PopoverPrimitive.Root.Props<Payload>

function DatePicker<Payload>(props: DatePickerProps<Payload>) {
  return <PopoverPrimitive.Root {...props} />
}

type DatePickerTriggerProps<Payload> = Omit<
  PopoverPrimitive.Trigger.Props<Payload>,
  "className" | "style"
> &
  StateOverrides & {
    size?: keyof typeof selectStyles.sizes
    placeholder?: ReactNode
    icon?: ReactNode
  }

function DatePickerTrigger<Payload>({
  xstyle,
  style,
  className,
  size = "default",
  placeholder = "Pick a date",
  icon = <CalendarBlankIcon aria-hidden="true" />,
  "aria-invalid": ariaInvalid,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  id: idProp,
  disabled,
  children,
  ...props
}: DatePickerTriggerProps<Payload>) {
  const fieldState = use(FieldStateContext)
  const invalid = isInvalid(ariaInvalid)
  const empty = children == null || children === false || children === ""
  const generatedId = useId()
  const id = idProp ?? generatedId
  const valueId = `${id}-value`
  const label = ariaLabelledBy ?? (ariaLabel == null ? undefined : id)
  return (
    <PopoverPrimitive.Trigger
      data-slot="date-picker-trigger"
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={label == null ? undefined : `${label} ${valueId}`}
      data-size={size}
      data-placeholder={empty || undefined}
      aria-invalid={invalid || undefined}
      disabled={disabled ?? fieldState?.disabled}
      {...props}
      {...stateStyles(
        (state: PopoverPrimitive.Trigger.State) => [
          selectStyles.trigger,
          selectStyles.sizes[size],
          styles.trigger,
          empty && selectStyles.triggerPlaceholder,
          isInvalid(ariaInvalid, fieldState) && selectStyles.invalid,
          state.disabled && selectStyles.triggerDisabled,
          xstyle,
        ],
        { className, style, hook: "arene-icons" },
      )}
    >
      <span {...stylex.props(styles.icon)}>{icon}</span>
      <span id={valueId} {...stylex.props(styles.value)}>
        {empty ? placeholder : children}
      </span>
    </PopoverPrimitive.Trigger>
  )
}

type DatePickerContentProps = Parameters<typeof PopoverContent>[0]

function DatePickerContent({ ref, xstyle, initialFocus, ...props }: DatePickerContentProps) {
  const popup = useRef<HTMLDivElement | null>(null)

  const setRef = (node: HTMLDivElement | null) => {
    popup.current = node
    if (typeof ref === "function") ref(node)
    else if (ref) ref.current = node
  }

  return (
    <FieldStateContext value={null}>
      <PopoverContent
        ref={setRef}
        data-slot="date-picker-content"
        align="start"
        initialFocus={initialFocus ?? (() => focusableDay(popup.current) ?? true)}
        xstyle={[styles.content, xstyle]}
        {...props}
      />
    </FieldStateContext>
  )
}

export {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
  type DatePickerContentProps,
  type DatePickerProps,
  type DatePickerTriggerProps,
}
