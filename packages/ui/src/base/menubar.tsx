"use client"

import type { ComponentProps, CSSProperties } from "react"
import { Menubar as MenubarPrimitive } from "@base-ui/react/menubar"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"

import { menuStyles } from "@ui/lib/menu-styles"
import { stateStyles } from "@ui/lib/state-styles"
import { states } from "@ui/theme/states"
import { color, duration, ease, leading, space, text } from "@ui/theme/tokens.stylex"
import {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuContent,
  type DropdownMenuContentProps,
} from "@ui/base/dropdown-menu"

const wellInset = Number.parseFloat(space.s0_5) * 16

const popupGap = 4

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "stretch",
    height: space.s8,
    gap: space.s0_5,
  },
  vertical: { flexDirection: "column", height: "auto" },
  trigger: {
    "--arene-border-color": color.transparent,
    display: "flex",
    alignItems: "center",
    userSelect: "none",
    borderWidth: 1,
    borderStyle: "solid",
    paddingInline: space.s1_5,
    paddingBlock: space.s0_5,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 500,
    backgroundColor: { default: color.transparent, ":hover": color.itemHighlightBg },
    transitionProperty: "color, background-color, border-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  open: {
    color: color.secondaryForeground,
  },
})

const menubarStyles = {
  base: [states.well, states.wellSm, styles.root],
  vertical: styles.vertical,
  trigger: [styles.trigger, states.wellItem, states.focusRing],
  triggerOpen: [states.key, states.keySurface, states.wellKey, styles.open],
  triggerDisabled: states.disabled,
  ...menuStyles,
}

type Overrides = { xstyle?: StyleXStyles; className?: string; style?: CSSProperties }

type MenubarProps = Omit<MenubarPrimitive.Props, "className" | "style"> & Overrides

function Menubar({ xstyle, className, style, ...props }: MenubarProps) {
  return (
    <MenubarPrimitive
      data-slot="menubar"
      {...props}
      {...stateStyles(
        (state) => [
          states.well,
          states.wellSm,
          styles.root,
          state.orientation === "vertical" && styles.vertical,
          xstyle,
        ],
        { className, style },
      )}
    />
  )
}

type MenubarTriggerProps = Omit<MenuPrimitive.Trigger.Props, "className" | "style"> & Overrides

function MenubarTrigger({ xstyle, className, style, ...props }: MenubarTriggerProps) {
  return (
    <MenuPrimitive.Trigger
      data-slot="menubar-trigger"
      {...props}
      {...stateStyles(
        (state) => [
          styles.trigger,
          states.wellItem,
          states.focusRing,
          state.open && [states.key, states.keySurface, states.wellKey, styles.open],
          state.disabled && states.disabled,
          xstyle,
        ],
        { className, style },
      )}
    />
  )
}

type MenubarContentProps = DropdownMenuContentProps

function MenubarContent({
  alignOffset = -4,
  sideOffset = wellInset + popupGap,
  ...props
}: MenubarContentProps) {
  return (
    <DropdownMenuContent
      data-slot="menubar-content"
      alignOffset={alignOffset}
      sideOffset={sideOffset}
      {...props}
    />
  )
}

function MenubarMenu(props: ComponentProps<typeof DropdownMenu>) {
  return <DropdownMenu {...props} />
}

function MenubarPortal(props: ComponentProps<typeof DropdownMenuPortal>) {
  return <DropdownMenuPortal {...props} />
}

function MenubarGroup(props: ComponentProps<typeof DropdownMenuGroup>) {
  return <DropdownMenuGroup data-slot="menubar-group" {...props} />
}

function MenubarItem(props: ComponentProps<typeof DropdownMenuItem>) {
  return <DropdownMenuItem data-slot="menubar-item" {...props} />
}

function MenubarLabel(props: ComponentProps<typeof DropdownMenuLabel>) {
  return <DropdownMenuLabel data-slot="menubar-label" {...props} />
}

function MenubarSeparator(props: ComponentProps<typeof DropdownMenuSeparator>) {
  return <DropdownMenuSeparator data-slot="menubar-separator" {...props} />
}

function MenubarShortcut(props: ComponentProps<typeof DropdownMenuShortcut>) {
  return <DropdownMenuShortcut data-slot="menubar-shortcut" {...props} />
}

function MenubarCheckboxItem(props: ComponentProps<typeof DropdownMenuCheckboxItem>) {
  return <DropdownMenuCheckboxItem data-slot="menubar-checkbox-item" {...props} />
}

function MenubarRadioGroup(props: ComponentProps<typeof DropdownMenuRadioGroup>) {
  return <DropdownMenuRadioGroup data-slot="menubar-radio-group" {...props} />
}

function MenubarRadioItem(props: ComponentProps<typeof DropdownMenuRadioItem>) {
  return <DropdownMenuRadioItem data-slot="menubar-radio-item" {...props} />
}

function MenubarSub(props: ComponentProps<typeof DropdownMenuSub>) {
  return <DropdownMenuSub {...props} />
}

function MenubarSubTrigger(props: ComponentProps<typeof DropdownMenuSubTrigger>) {
  return <DropdownMenuSubTrigger data-slot="menubar-sub-trigger" {...props} />
}

function MenubarSubContent(props: ComponentProps<typeof DropdownMenuSubContent>) {
  return <DropdownMenuSubContent data-slot="menubar-sub-content" {...props} />
}

export {
  Menubar,
  MenubarTrigger,
  MenubarContent,
  MenubarMenu,
  MenubarPortal,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarSeparator,
  MenubarShortcut,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
  menubarStyles,
  type MenubarContentProps,
  type MenubarProps,
  type MenubarTriggerProps,
}
