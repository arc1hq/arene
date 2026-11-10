"use client"

import { use, useRef, type CSSProperties, type ReactNode } from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { CalendarBlankIcon } from "@phosphor-icons/react/dist/csr/CalendarBlank"

import { focusableDay } from "@ui/base/calendar"
import { PopoverContent } from "@ui/base/popover"
import { selectStyles } from "@ui/base/select"
import { FieldStateContext } from "@ui/lib/field-state"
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

function DatePicker<Payload>(props: PopoverPrimitive.Root.Props<Payload>) {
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
  children,
  ...props
}: DatePickerTriggerProps<Payload>) {
  const fieldState = use(FieldStateContext)
  const invalid = ariaInvalid != null && ariaInvalid !== false
  const empty = children == null || children === false || children === ""
  return (
    <PopoverPrimitive.Trigger
      data-slot="date-picker-trigger"
      data-size={size}
      data-placeholder={empty || undefined}
      aria-invalid={invalid || undefined}
      {...props}
      {...stateStyles(
        (state: PopoverPrimitive.Trigger.State) => [
          selectStyles.trigger,
          selectStyles.sizes[size],
          styles.trigger,
          empty && selectStyles.triggerPlaceholder,
          (fieldState?.valid === false || invalid) && selectStyles.invalid,
          state.disabled && selectStyles.triggerDisabled,
          xstyle,
        ],
        { className, style, hook: "carbon-icons" },
      )}
    >
      <span {...stylex.props(styles.icon)}>{icon}</span>
      <span {...stylex.props(styles.value)}>{empty ? placeholder : children}</span>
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
    <PopoverContent
      ref={setRef}
      data-slot="date-picker-content"
      align="start"
      initialFocus={initialFocus ?? (() => focusableDay(popup.current) ?? true)}
      xstyle={[styles.content, xstyle]}
      {...props}
    />
  )
}

export { DatePicker, DatePickerContent, DatePickerTrigger }
