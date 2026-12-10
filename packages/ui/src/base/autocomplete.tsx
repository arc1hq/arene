"use client"

import type { CSSProperties } from "react"
import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown"
import { XIcon } from "@phosphor-icons/react/dist/csr/X"

import { Input } from "@ui/base/input"
import { InputGroup, InputGroupAddon, InputGroupButton } from "@ui/base/input-group"
import { isInvalid } from "@ui/lib/field-state"
import { menuParts, menuStyles } from "@ui/lib/menu-styles"
import { stateStyles } from "@ui/lib/state-styles"
import { popupSlide, states } from "@ui/theme/states"
import { color, leading, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  content: {
    width: "var(--anchor-width)",
    maxWidth: "var(--available-width)",
    maxHeight: "min(18rem, var(--available-height))",
    overscrollBehavior: "contain",
    scrollPaddingTop: space.s1,
    scrollPaddingBottom: space.s1,
  },
  contentEmpty: { padding: 0 },
  message: {
    display: "flex",
    width: "100%",
    alignItems: "center",
    gap: space.s2,
    paddingInline: space.s1_5,
    paddingBlock: { default: space.s2, ":empty": 0 },
    fontSize: text.sm,
    lineHeight: leading.sm,
    color: color.mutedForeground,
    "--arene-icon-size": space.s4,
  },
  empty: { justifyContent: "center", textAlign: "center" },
  frame: { width: "auto" },
  inputTrigger: {
    color: color.mutedForeground,
    "--arene-menu-open-bg": color.transparent,
    "--arene-menu-open-fg": color.current,
  },
})

const autocompleteStyles = {
  content: [...menuStyles.content, styles.content],
  item: menuStyles.item,
  itemHighlighted: menuStyles.itemHighlighted,
  itemDisabled: menuStyles.itemDisabled,
  label: menuStyles.label,
  separator: menuStyles.separator,
  empty: [styles.message, styles.empty],
  status: styles.message,
}

type AutocompleteLabels = { clear: string; open: string }

const defaultAutocompleteLabels: AutocompleteLabels = { clear: "Clear", open: "Open" }

type Overrides = { xstyle?: StyleXStyles; className?: string }

type StateOverrides = Overrides & { style?: CSSProperties }

type AutocompleteProps<Value> = Omit<AutocompletePrimitive.Root.Props<Value>, "items"> & {
  items?: readonly Value[]
}

function Autocomplete<Value>(props: AutocompleteProps<Value>) {
  return <AutocompletePrimitive.Root {...props} />
}

type AutocompleteTriggerProps = Omit<AutocompletePrimitive.Trigger.Props, "className" | "style"> &
  StateOverrides

function AutocompleteTrigger({
  xstyle,
  className,
  style,
  children,
  ...props
}: AutocompleteTriggerProps) {
  const sx = stylex.props(xstyle)
  return (
    <AutocompletePrimitive.Trigger
      data-slot="autocomplete-trigger"
      {...sx}
      {...props}
      className={clsx("arene-icons", sx.className, className)}
      style={{ ...sx.style, ...style }}
    >
      {children ?? <CaretDownIcon aria-hidden="true" />}
    </AutocompletePrimitive.Trigger>
  )
}

type AutocompleteClearProps = Omit<AutocompletePrimitive.Clear.Props, "className"> &
  Overrides & { labels?: Partial<AutocompleteLabels> }

function AutocompleteClear({ xstyle, className, labels, ...props }: AutocompleteClearProps) {
  const labelText = { ...defaultAutocompleteLabels, ...labels }
  return (
    <AutocompletePrimitive.Clear
      data-slot="autocomplete-clear"
      render={
        <InputGroupButton
          data-slot="autocomplete-clear"
          size="icon-xs"
          xstyle={xstyle}
          className={className}
        />
      }
      aria-label={labelText.clear}
      {...props}
    >
      <XIcon aria-hidden="true" />
    </AutocompletePrimitive.Clear>
  )
}

type AutocompleteInputProps = Omit<AutocompletePrimitive.Input.Props, "className"> &
  Overrides & {
    showTrigger?: boolean
    showClear?: boolean
    labels?: Partial<AutocompleteLabels>
  }

function AutocompleteInput({
  xstyle,
  className,
  children,
  disabled = false,
  "aria-invalid": ariaInvalid,
  showTrigger = false,
  showClear = false,
  labels,
  ...props
}: AutocompleteInputProps) {
  const labelText = { ...defaultAutocompleteLabels, ...labels }
  const invalid = isInvalid(ariaInvalid)

  return (
    <AutocompletePrimitive.InputGroup
      render={
        <InputGroup
          disabled={disabled}
          invalid={invalid}
          xstyle={[styles.frame, xstyle]}
          className={className}
        />
      }
    >
      <AutocompletePrimitive.Input
        render={<Input />}
        aria-invalid={invalid || undefined}
        {...props}
      />
      {(showTrigger || showClear) && (
        <InputGroupAddon align="inline-end">
          {showClear && <AutocompleteClear disabled={disabled} labels={labels} />}
          {showTrigger && (
            <AutocompleteTrigger
              render={
                <InputGroupButton
                  data-slot="autocomplete-trigger"
                  size="icon-xs"
                  xstyle={styles.inputTrigger}
                />
              }
              aria-label={labelText.open}
              disabled={disabled}
            />
          )}
        </InputGroupAddon>
      )}
      {children}
    </AutocompletePrimitive.InputGroup>
  )
}

type AutocompleteContentProps = Omit<AutocompletePrimitive.Popup.Props, "className" | "style"> &
  Pick<
    AutocompletePrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "anchor"
  > &
  StateOverrides

function AutocompleteContent({
  xstyle,
  style,
  className,
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset = 0,
  anchor,
  ...props
}: AutocompleteContentProps) {
  return (
    <AutocompletePrimitive.Portal>
      <AutocompletePrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        anchor={anchor}
        {...stylex.props(states.positioner)}
      >
        <AutocompletePrimitive.Popup
          data-slot="autocomplete-content"
          {...props}
          {...stateStyles(
            (state) => [
              ...menuStyles.content,
              styles.content,
              state.empty && styles.contentEmpty,
              (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
                states.transparent,
              (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
                popupSlide[state.side],
              state.transitionStatus === "ending" && menuStyles.contentExit,
              xstyle,
            ],
            { className, style, hook: "no-scrollbar" },
          )}
        />
      </AutocompletePrimitive.Positioner>
    </AutocompletePrimitive.Portal>
  )
}

type AutocompleteListProps = Omit<AutocompletePrimitive.List.Props, "className" | "style"> &
  StateOverrides

function AutocompleteList({ xstyle, style, className, ...props }: AutocompleteListProps) {
  return (
    <AutocompletePrimitive.List
      data-slot="autocomplete-list"
      {...props}
      {...stateStyles(() => [xstyle], { className, style })}
    />
  )
}

type AutocompleteItemProps = Omit<AutocompletePrimitive.Item.Props, "className" | "style"> &
  StateOverrides

function AutocompleteItem({ xstyle, style, className, ...props }: AutocompleteItemProps) {
  return (
    <AutocompletePrimitive.Item
      data-slot="autocomplete-item"
      {...props}
      {...stateStyles(
        (state) => [
          ...menuStyles.item,
          state.highlighted && menuStyles.itemHighlighted,
          state.disabled && menuStyles.itemDisabled,
          xstyle,
        ],
        { className, style, hook: "arene-icons" },
      )}
    />
  )
}

function AutocompleteGroup(props: AutocompletePrimitive.Group.Props) {
  return <AutocompletePrimitive.Group data-slot="autocomplete-group" {...props} />
}

type AutocompleteLabelProps = Omit<AutocompletePrimitive.GroupLabel.Props, "className" | "style"> &
  StateOverrides

function AutocompleteLabel({ xstyle, className, style, ...props }: AutocompleteLabelProps) {
  const sx = stylex.props(menuParts.label, xstyle)
  return (
    <AutocompletePrimitive.GroupLabel
      data-slot="autocomplete-label"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

function AutocompleteCollection(props: AutocompletePrimitive.Collection.Props) {
  return <AutocompletePrimitive.Collection {...props} />
}

type AutocompleteEmptyProps = Omit<AutocompletePrimitive.Empty.Props, "className" | "style"> &
  StateOverrides

function AutocompleteEmpty({ xstyle, className, style, ...props }: AutocompleteEmptyProps) {
  const sx = stylex.props(styles.message, styles.empty, xstyle)
  return (
    <AutocompletePrimitive.Empty
      data-slot="autocomplete-empty"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type AutocompleteStatusProps = Omit<AutocompletePrimitive.Status.Props, "className" | "style"> &
  StateOverrides

function AutocompleteStatus({ xstyle, className, style, ...props }: AutocompleteStatusProps) {
  const sx = stylex.props(styles.message, xstyle)
  return (
    <AutocompletePrimitive.Status
      data-slot="autocomplete-status"
      {...sx}
      {...props}
      className={clsx("arene-icons", sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type AutocompleteSeparatorProps = Omit<
  AutocompletePrimitive.Separator.Props,
  "className" | "style"
> &
  StateOverrides

function AutocompleteSeparator({ xstyle, className, style, ...props }: AutocompleteSeparatorProps) {
  const sx = stylex.props(menuParts.separator, xstyle)
  return (
    <AutocompletePrimitive.Separator
      data-slot="autocomplete-separator"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

const useAutocompleteFilter = AutocompletePrimitive.useFilter

export {
  Autocomplete,
  AutocompleteClear,
  AutocompleteCollection,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteSeparator,
  AutocompleteStatus,
  AutocompleteTrigger,
  autocompleteStyles,
  defaultAutocompleteLabels,
  useAutocompleteFilter,
  type AutocompleteClearProps,
  type AutocompleteContentProps,
  type AutocompleteEmptyProps,
  type AutocompleteInputProps,
  type AutocompleteItemProps,
  type AutocompleteLabelProps,
  type AutocompleteLabels,
  type AutocompleteListProps,
  type AutocompleteProps,
  type AutocompleteSeparatorProps,
  type AutocompleteStatusProps,
  type AutocompleteTriggerProps,
}
