"use client"

import type { CSSProperties } from "react"
import { createContext, use, useRef } from "react"
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check"
import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown"
import { XIcon } from "@phosphor-icons/react/dist/csr/X"

import { Button } from "@ui/base/button"
import { Input } from "@ui/base/input"
import { InputGroup, InputGroupAddon, InputGroupButton } from "@ui/base/input-group"
import { isInvalid } from "@ui/lib/field-state"
import { menuParts } from "@ui/lib/menu-styles"
import { stateStyles } from "@ui/lib/state-styles"
import { popupSlide, states } from "@ui/theme/states"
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

const ComboboxContentContext = createContext(false)

const styles = stylex.create({
  content: {
    zIndex: layer.popup,
    width: "var(--anchor-width)",
    minWidth: "9rem",
    maxWidth: "var(--available-width)",
    maxHeight: "var(--available-height)",
    overflow: "hidden",
    "--arene-popup-radius": radius.lg,
    borderRadius: "var(--arene-popup-radius)",
    transformOrigin: "var(--transform-origin)",
    transitionProperty: "opacity, transform",
    transitionDuration: { default: duration.fade, "@media (prefers-reduced-motion: reduce)": "0s" },
    transitionTimingFunction: ease.standard,
  },
  list: {
    maxHeight: "min(calc(18rem - 2.25rem), calc(var(--available-height) - 2.25rem))",
    overflowY: "auto",
    overscrollBehavior: "contain",
    scrollPaddingTop: space.s1,
    scrollPaddingBottom: space.s1,
    padding: space.s1,
  },
  listEmpty: { padding: 0 },
  empty: {
    display: "flex",
    width: "100%",
    justifyContent: "center",
    paddingBlock: { default: space.s2, ":empty": 0 },
    textAlign: "center",
    fontSize: text.sm,
    lineHeight: leading.sm,
    color: color.mutedForeground,
  },
  chevron: { color: color.mutedForeground },
  frame: { width: "auto" },
  frameInPopup: {
    margin: space.s1,
    marginBlockEnd: 0,
    borderRadius: `max(0px, calc(var(--arene-popup-radius, ${radius.lg}) - ${space.s1}))`,
    backgroundColor: `color-mix(in oklab, ${color.input} 30%, transparent)`,
  },
  inputTrigger: {
    color: color.mutedForeground,
    "--arene-menu-open-bg": color.transparent,
    "--arene-menu-open-fg": color.current,
  },
  chips: {
    display: "flex",
    minHeight: space.s8,
    flexWrap: "wrap",
    alignItems: "center",
    gap: space.s1,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: "solid",
    paddingInline: space.s1,
    paddingBlock: space.s1,
    fontSize: text.sm,
    lineHeight: leading.sm,
    transitionProperty: "color, background-color, border-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  chipsDrop: {
    borderColor: {
      default: "var(--arene-border-color)",
      ":hover": color.fieldHoverEdge,
      ":focus-within": color.ring,
    },
    boxShadow: { default: shadow.field, ":focus-within": `${shadow.field}, ${shadow.fieldFocus}` },
  },
  chip: {
    display: "flex",
    width: "fit-content",
    height: space.s5,
    alignItems: "center",
    justifyContent: "center",
    gap: space.s1,
    whiteSpace: "nowrap",
    borderRadius: radius.sm,
    paddingInline: space.s1_5,
    backgroundColor: color.muted,
    color: color.foreground,
    fontSize: text.xs,
    lineHeight: leading.xs,
    fontWeight: 500,
  },
  chipWithRemove: { paddingInlineEnd: 0 },
  chipRemove: {
    position: "relative",
    width: space.s5,
    height: space.s5,
    marginInlineStart: `calc(-1 * ${space.s1})`,
    opacity: { default: 0.5, ":hover": 1 },
    "::after": {
      content: "''",
      position: "absolute",
      inset: `calc(-1 * ${space.s1})`,
    },
  },
  chipsInput: {
    flexGrow: 1,
    minWidth: space.s16,
    height: space.s5,
    paddingInline: space.s1_5,
    borderWidth: 0,
    backgroundColor: color.transparent,
    color: color.foreground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    outlineStyle: "none",
    "::placeholder": { color: color.mutedForeground },
  },
})

const comboboxStyles = {
  content: [states.popupSurface, styles.content],
  list: styles.list,
  item: [menuParts.item, states.popupItem, menuParts.indicatorItem],
  itemHighlighted: states.itemHighlight,
  itemDisabled: states.disabled,
  label: menuParts.label,
  empty: styles.empty,
  separator: menuParts.separator,
  chips: [styles.chips, states.focusWithinRing, states.fieldSurface, styles.chipsDrop],
  chip: styles.chip,
  chipsInput: styles.chipsInput,
}

type ComboboxLabels = { clear: string; open: string; remove: string }

const defaultComboboxLabels: ComboboxLabels = { clear: "Clear", open: "Open", remove: "Remove" }

type Overrides = { xstyle?: StyleXStyles; className?: string }

type StateOverrides = Overrides & { style?: CSSProperties }

type ComboboxProps<
  Value,
  Multiple extends boolean | undefined = false,
> = ComboboxPrimitive.Root.Props<Value, Multiple>

function Combobox<Value, Multiple extends boolean | undefined = false>(
  props: ComboboxProps<Value, Multiple>,
) {
  return <ComboboxPrimitive.Root {...props} />
}

function ComboboxValue(props: ComboboxPrimitive.Value.Props) {
  return <ComboboxPrimitive.Value {...props} />
}

type ComboboxTriggerProps = Omit<ComboboxPrimitive.Trigger.Props, "className" | "style"> &
  StateOverrides

function ComboboxTrigger({ xstyle, className, style, children, ...props }: ComboboxTriggerProps) {
  const sx = stylex.props(xstyle)
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      {...sx}
      {...props}
      className={clsx("arene-icons", sx.className, className)}
      style={{ ...sx.style, ...style }}
    >
      {children}
      <CaretDownIcon aria-hidden="true" {...stylex.props(styles.chevron)} />
    </ComboboxPrimitive.Trigger>
  )
}

type ComboboxClearProps = Omit<ComboboxPrimitive.Clear.Props, "className"> &
  Overrides & { labels?: Partial<ComboboxLabels> }

function ComboboxClear({ xstyle, className, labels, ...props }: ComboboxClearProps) {
  const labelText = { ...defaultComboboxLabels, ...labels }
  return (
    <ComboboxPrimitive.Clear
      data-slot="combobox-clear"
      render={
        <InputGroupButton
          data-slot="combobox-clear"
          size="icon-xs"
          xstyle={xstyle}
          className={className}
        />
      }
      aria-label={labelText.clear}
      {...props}
    >
      <XIcon aria-hidden="true" />
    </ComboboxPrimitive.Clear>
  )
}

type ComboboxInputProps = Omit<ComboboxPrimitive.Input.Props, "className"> &
  Overrides & {
    showTrigger?: boolean
    showClear?: boolean
    labels?: Partial<ComboboxLabels>
  }

function ComboboxInput({
  xstyle,
  className,
  children,
  disabled = false,
  "aria-invalid": ariaInvalid,
  showTrigger = true,
  showClear = false,
  labels,
  ...props
}: ComboboxInputProps) {
  const labelText = { ...defaultComboboxLabels, ...labels }
  const inPopup = use(ComboboxContentContext)
  const invalid = isInvalid(ariaInvalid)

  return (
    <ComboboxPrimitive.InputGroup
      render={
        <InputGroup
          disabled={disabled}
          invalid={invalid}
          xstyle={[styles.frame, inPopup && styles.frameInPopup, xstyle]}
          className={className}
        />
      }
    >
      <ComboboxPrimitive.Input render={<Input />} aria-invalid={invalid || undefined} {...props} />
      {(showTrigger || showClear) && (
        <InputGroupAddon align="inline-end">
          {showClear && <ComboboxClear disabled={disabled} labels={labels} />}
          {showTrigger && (
            <ComboboxTrigger
              render={
                <InputGroupButton
                  data-slot="combobox-trigger"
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
    </ComboboxPrimitive.InputGroup>
  )
}

type ComboboxContentProps = Omit<ComboboxPrimitive.Popup.Props, "className" | "style"> &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "anchor"
  > &
  StateOverrides

function ComboboxContent({
  xstyle,
  style,
  className,
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset = 0,
  anchor,
  ...props
}: ComboboxContentProps) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        anchor={anchor}
        {...stylex.props(states.positioner)}
      >
        <ComboboxContentContext value>
          <ComboboxPrimitive.Popup
            data-slot="combobox-content"
            {...props}
            {...stateStyles(
              (state) => [
                states.popupSurface,
                styles.content,
                (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
                  states.transparent,
                (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
                  popupSlide[state.side],
                state.transitionStatus === "ending" && states.popupExit,
                xstyle,
              ],
              { className, style },
            )}
          />
        </ComboboxContentContext>
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  )
}

type ComboboxListProps = Omit<ComboboxPrimitive.List.Props, "className" | "style"> & StateOverrides

function ComboboxList({ xstyle, style, className, ...props }: ComboboxListProps) {
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      {...props}
      {...stateStyles((state) => [styles.list, state.empty && styles.listEmpty, xstyle], {
        className,
        style,
        hook: "no-scrollbar",
      })}
    />
  )
}

type ComboboxItemProps = Omit<ComboboxPrimitive.Item.Props, "className" | "style"> & StateOverrides

function ComboboxItem({ xstyle, style, className, children, ...props }: ComboboxItemProps) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      {...props}
      {...stateStyles(
        (state) => [
          menuParts.item,
          states.popupItem,
          menuParts.indicatorItem,
          state.highlighted && states.itemHighlight,
          state.disabled && states.disabled,
          xstyle,
        ],
        { className, style, hook: "arene-icons" },
      )}
    >
      {children}
      <ComboboxPrimitive.ItemIndicator
        render={<span data-slot="combobox-item-indicator" {...stylex.props(menuParts.indicator)} />}
      >
        <CheckIcon aria-hidden="true" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  )
}

function ComboboxGroup(props: ComboboxPrimitive.Group.Props) {
  return <ComboboxPrimitive.Group data-slot="combobox-group" {...props} />
}

type ComboboxLabelProps = Omit<ComboboxPrimitive.GroupLabel.Props, "className" | "style"> &
  StateOverrides

function ComboboxLabel({ xstyle, className, style, ...props }: ComboboxLabelProps) {
  const sx = stylex.props(menuParts.label, xstyle)
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

function ComboboxCollection(props: ComboboxPrimitive.Collection.Props) {
  return <ComboboxPrimitive.Collection {...props} />
}

type ComboboxEmptyProps = Omit<ComboboxPrimitive.Empty.Props, "className" | "style"> &
  StateOverrides

function ComboboxEmpty({ xstyle, className, style, ...props }: ComboboxEmptyProps) {
  const sx = stylex.props(styles.empty, xstyle)
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type ComboboxSeparatorProps = Omit<ComboboxPrimitive.Separator.Props, "className" | "style"> &
  StateOverrides

function ComboboxSeparator({ xstyle, className, style, ...props }: ComboboxSeparatorProps) {
  const sx = stylex.props(menuParts.separator, xstyle)
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      role="none"
      aria-orientation={undefined}
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type ComboboxChipsProps = Omit<ComboboxPrimitive.Chips.Props, "className" | "style"> &
  StateOverrides

function ComboboxChips({ xstyle, className, style, ...props }: ComboboxChipsProps) {
  const sx = stylex.props(
    styles.chips,
    states.focusWithinRing,
    states.fieldSurface,
    styles.chipsDrop,
    xstyle,
  )
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type ComboboxChipProps = Omit<ComboboxPrimitive.Chip.Props, "className" | "style"> &
  StateOverrides & { showRemove?: boolean; labels?: Partial<ComboboxLabels> }

function ComboboxChip({
  xstyle,
  style,
  className,
  children,
  showRemove = true,
  labels,
  ...props
}: ComboboxChipProps) {
  const labelText = { ...defaultComboboxLabels, ...labels }
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      {...props}
      {...stateStyles(
        (state) => [
          styles.chip,
          showRemove && styles.chipWithRemove,
          state.disabled && states.disabled,
          xstyle,
        ],
        { className, style },
      )}
    >
      {children}
      {showRemove && (
        <ComboboxPrimitive.ChipRemove
          data-slot="combobox-chip-remove"
          render={
            <Button
              data-slot="combobox-chip-remove"
              variant="ghost"
              size="icon-xs"
              xstyle={styles.chipRemove}
            />
          }
          aria-label={labelText.remove}
        >
          <XIcon aria-hidden="true" />
        </ComboboxPrimitive.ChipRemove>
      )}
    </ComboboxPrimitive.Chip>
  )
}

type ComboboxChipsInputProps = Omit<ComboboxPrimitive.Input.Props, "className" | "style"> &
  StateOverrides

function ComboboxChipsInput({ xstyle, className, style, ...props }: ComboboxChipsInputProps) {
  const sx = stylex.props(styles.chipsInput, xstyle)
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-chip-input"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

function useComboboxAnchor() {
  return useRef<HTMLDivElement | null>(null)
}

export {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxClear,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  comboboxStyles,
  defaultComboboxLabels,
  useComboboxAnchor,
  type ComboboxChipProps,
  type ComboboxChipsInputProps,
  type ComboboxChipsProps,
  type ComboboxClearProps,
  type ComboboxContentProps,
  type ComboboxEmptyProps,
  type ComboboxInputProps,
  type ComboboxItemProps,
  type ComboboxLabelProps,
  type ComboboxLabels,
  type ComboboxListProps,
  type ComboboxProps,
  type ComboboxSeparatorProps,
  type ComboboxTriggerProps,
}
