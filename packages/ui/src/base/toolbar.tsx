"use client"

import type { CSSProperties } from "react"
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"

import { buttonStyles, type ButtonSize, type ButtonVariant } from "@ui/base/button"
import { inputStyles } from "@ui/base/input"
import { Toggle, ToggleGroupContext, type ToggleProps } from "@ui/base/toggle"
import { separatorStyles } from "@ui/base/separator"
import { stateStyles } from "@ui/lib/state-styles"
import { states } from "@ui/theme/states"
import { color, space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: space.s1,
    width: "fit-content",
  },
  vertical: { flexDirection: "column", alignItems: "stretch" },
  group: { display: "flex", alignItems: "center", gap: space.s1 },
  separator: { marginInline: space.s1, marginBlock: space.s1 },
  separatorHorizontal: { width: "auto" },
  ghostOnWell: {
    backgroundColor: { default: null, ":hover": color.itemHighlightBg },
    "--arene-menu-open-bg": color.itemHighlightBg,
  },
})
const toolbarStyles = {
  base: [states.well, styles.root],
  vertical: styles.vertical,
  group: styles.group,
  separator: styles.separator,
  ghostOnWell: styles.ghostOnWell,
  nestedButton: states.wellItem,
  nestedInput: states.wellItem,
}
type Overrides = { xstyle?: StyleXStyles; className?: string; style?: CSSProperties }
type ButtonOptions = { variant?: ButtonVariant; size?: ButtonSize }

type ToolbarProps = Omit<ToolbarPrimitive.Root.Props, "className" | "style"> & Overrides
type ToolbarGroupProps = Omit<ToolbarPrimitive.Group.Props, "className" | "style"> & Overrides
type ToolbarButtonProps = Omit<ToolbarPrimitive.Button.Props, "className" | "style"> &
  Overrides &
  ButtonOptions
type ToolbarToggleProps<Value extends string = string> = ToggleProps<Value> & {
  focusableWhenDisabled?: boolean
}
type ToolbarLinkProps = Omit<ToolbarPrimitive.Link.Props, "className" | "style"> &
  Overrides &
  ButtonOptions
type ToolbarInputProps = Omit<ToolbarPrimitive.Input.Props, "className" | "style"> & Overrides
type ToolbarSeparatorProps = Omit<ToolbarPrimitive.Separator.Props, "className" | "style"> &
  Overrides

function Toolbar({ xstyle, className, style, children, ...props }: ToolbarProps) {
  return (
    <ToolbarPrimitive.Root
      data-slot="toolbar"
      {...props}
      {...stateStyles(
        (state) => [
          states.well,
          styles.root,
          state.orientation === "vertical" && styles.vertical,
          xstyle,
        ],
        { className, style },
      )}
    >
      <ToggleGroupContext value={{ onWell: true }}>{children}</ToggleGroupContext>
    </ToolbarPrimitive.Root>
  )
}
function ToolbarGroup({ xstyle, className, style, ...props }: ToolbarGroupProps) {
  return (
    <ToolbarPrimitive.Group
      data-slot="toolbar-group"
      {...props}
      {...stateStyles(
        (state) => [styles.group, state.orientation === "vertical" && styles.vertical, xstyle],
        { className, style },
      )}
    />
  )
}
function ToolbarButton({
  variant = "ghost",
  size = "default",
  xstyle,
  className,
  style,
  ...props
}: ToolbarButtonProps) {
  return (
    <ToolbarPrimitive.Button
      data-slot="toolbar-button"
      data-variant={variant}
      data-size={size}
      {...props}
      {...stateStyles(
        (state) => [
          buttonStyles.base,
          buttonStyles.variants[variant],
          variant === "ghost" && styles.ghostOnWell,
          buttonStyles.sizes[size],
          states.wellItem,
          state.disabled && (state.focusable ? states.disabledFocusable : states.disabled),
          xstyle,
        ],
        { className, style, hook: "arene-icons" },
      )}
    />
  )
}
function ToolbarToggle<Value extends string = string>({
  focusableWhenDisabled = true,
  ...props
}: ToolbarToggleProps<Value>) {
  return (
    <ToolbarPrimitive.Button
      disabled={props.disabled}
      nativeButton={props.nativeButton}
      focusableWhenDisabled={focusableWhenDisabled}
      render={<Toggle data-slot="toolbar-toggle" {...props} />}
    />
  )
}

function ToolbarLink({
  variant = "link",
  size = "default",
  xstyle,
  className,
  style,
  ...props
}: ToolbarLinkProps) {
  return (
    <ToolbarPrimitive.Link
      data-slot="toolbar-link"
      data-variant={variant}
      data-size={size}
      {...props}
      {...stateStyles(
        () => [
          buttonStyles.base,
          buttonStyles.variants[variant],
          buttonStyles.sizes[size],
          states.wellItem,
          xstyle,
        ],
        { className, style, hook: "arene-icons" },
      )}
    />
  )
}
function ToolbarInput({ xstyle, className, style, ...props }: ToolbarInputProps) {
  return (
    <ToolbarPrimitive.Input
      data-slot="toolbar-input"
      {...props}
      {...stateStyles(
        (state) => [
          inputStyles.base,
          states.wellItem,
          state.disabled && (state.focusable ? states.disabledFocusable : states.disabled),
          xstyle,
        ],
        { className, style },
      )}
    />
  )
}
function ToolbarSeparator({ xstyle, className, style, ...props }: ToolbarSeparatorProps) {
  return (
    <ToolbarPrimitive.Separator
      data-slot="toolbar-separator"
      {...props}
      {...stateStyles(
        (state) => [
          separatorStyles.base,
          separatorStyles.orientations[state.orientation],
          styles.separator,
          state.orientation === "horizontal" && styles.separatorHorizontal,
          xstyle,
        ],
        { className, style },
      )}
    />
  )
}
export {
  Toolbar,
  ToolbarGroup,
  ToolbarButton,
  ToolbarToggle,
  ToolbarLink,
  ToolbarInput,
  ToolbarSeparator,
  toolbarStyles,
  type ToolbarButtonProps,
  type ToolbarGroupProps,
  type ToolbarInputProps,
  type ToolbarLinkProps,
  type ToolbarProps,
  type ToolbarSeparatorProps,
  type ToolbarToggleProps,
}
