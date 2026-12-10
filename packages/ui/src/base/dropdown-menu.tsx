"use client"

import type { CSSProperties } from "react"
import { useRender } from "@base-ui/react/use-render"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"

import { menuParts, menuStyles, submenuAlignOffset } from "@ui/lib/menu-styles"
import { stateStyles } from "@ui/lib/state-styles"
import { popupSlide, states } from "@ui/theme/states"

const styles = stylex.create({
  link: { cursor: "pointer" },
})

const dropdownMenuStyles = menuStyles

type ItemVariant = "default" | "destructive"

type Overrides = { xstyle?: StyleXStyles; className?: string }

type StateOverrides = Overrides & { style?: CSSProperties }

type DropdownMenuProps = MenuPrimitive.Root.Props

function DropdownMenu(props: DropdownMenuProps) {
  return <MenuPrimitive.Root {...props} />
}

function DropdownMenuPortal(props: MenuPrimitive.Portal.Props) {
  return <MenuPrimitive.Portal {...props} />
}

function DropdownMenuTrigger(props: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />
}

type DropdownMenuContentProps = Omit<MenuPrimitive.Popup.Props, "className" | "style"> &
  Pick<MenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset"> &
  StateOverrides

function DropdownMenuContent({
  xstyle,
  style,
  className,
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset = 0,
  ...props
}: DropdownMenuContentProps) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        {...stylex.props(states.positioner)}
      >
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-content"
          {...props}
          {...stateStyles(
            (state) => [
              ...menuStyles.content,
              (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
                states.transparent,
              (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
                popupSlide[state.side],
              state.transitionStatus === "ending" && menuStyles.contentExit,
              xstyle,
            ],
            { className, style },
          )}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

function DropdownMenuGroup(props: MenuPrimitive.Group.Props) {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
}

type DropdownMenuLabelProps = Omit<MenuPrimitive.GroupLabel.Props, "className" | "style"> &
  StateOverrides & { inset?: boolean }

function DropdownMenuLabel({ xstyle, className, style, inset, ...props }: DropdownMenuLabelProps) {
  const sx = stylex.props(menuParts.label, inset && menuParts.inset, xstyle)
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      data-inset={inset || undefined}
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type DropdownMenuItemProps = Omit<MenuPrimitive.Item.Props, "className" | "style"> &
  StateOverrides & { inset?: boolean; variant?: ItemVariant }

function DropdownMenuItem({
  xstyle,
  style,
  className,
  inset,
  variant = "default",
  ...props
}: DropdownMenuItemProps) {
  const destructive = variant === "destructive"
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset || undefined}
      data-variant={variant}
      {...props}
      {...stateStyles(
        (state) => [
          menuParts.item,
          states.popupItem,
          inset && menuParts.inset,
          destructive && menuParts.destructive,
          state.highlighted &&
            (destructive ? states.itemHighlightDestructive : states.itemHighlight),
          state.disabled && states.disabled,
          xstyle,
        ],
        { className, style, hook: "arene-icons" },
      )}
    />
  )
}

type DropdownMenuLinkItemProps = Omit<MenuPrimitive.LinkItem.Props, "className" | "style"> &
  StateOverrides & { inset?: boolean; disabled?: boolean }

function DropdownMenuLinkItem({
  xstyle,
  style,
  className,
  inset,
  disabled,
  onClick,
  ...props
}: DropdownMenuLinkItemProps) {
  return (
    <MenuPrimitive.LinkItem
      data-slot="dropdown-menu-link-item"
      data-inset={inset || undefined}
      data-disabled={disabled || undefined}
      aria-disabled={disabled || undefined}
      onClick={(event) => {
        if (disabled) event.preventDefault()
        onClick?.(event)
      }}
      {...props}
      {...stateStyles(
        (state) => [
          menuParts.item,
          states.popupItem,
          styles.link,
          inset && menuParts.inset,
          state.highlighted && states.itemHighlight,
          disabled && states.disabled,
          xstyle,
        ],
        { className, style, hook: "arene-icons" },
      )}
    />
  )
}

type DropdownMenuCheckboxItemProps = Omit<MenuPrimitive.CheckboxItem.Props, "className" | "style"> &
  StateOverrides & { inset?: boolean }

function DropdownMenuCheckboxItem({
  xstyle,
  style,
  className,
  inset,
  children,
  ...props
}: DropdownMenuCheckboxItemProps) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset || undefined}
      {...props}
      {...stateStyles(
        (state) => [
          menuParts.item,
          states.popupItem,
          menuParts.indicatorItem,
          inset && menuParts.inset,
          state.highlighted && states.itemHighlight,
          state.disabled && states.disabled,
          xstyle,
        ],
        { className, style, hook: "arene-icons" },
      )}
    >
      <span
        data-slot="dropdown-menu-checkbox-item-indicator"
        {...stylex.props(menuParts.indicator)}
      >
        <MenuPrimitive.CheckboxItemIndicator>
          <CheckIcon aria-hidden="true" />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup(props: MenuPrimitive.RadioGroup.Props) {
  return <MenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />
}

type DropdownMenuRadioItemProps = Omit<MenuPrimitive.RadioItem.Props, "className" | "style"> &
  StateOverrides & { inset?: boolean }

function DropdownMenuRadioItem({
  xstyle,
  style,
  className,
  inset,
  children,
  ...props
}: DropdownMenuRadioItemProps) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset || undefined}
      {...props}
      {...stateStyles(
        (state) => [
          menuParts.item,
          states.popupItem,
          menuParts.indicatorItem,
          inset && menuParts.inset,
          state.highlighted && states.itemHighlight,
          state.disabled && states.disabled,
          xstyle,
        ],
        { className, style, hook: "arene-icons" },
      )}
    >
      <span data-slot="dropdown-menu-radio-item-indicator" {...stylex.props(menuParts.indicator)}>
        <MenuPrimitive.RadioItemIndicator>
          <CheckIcon aria-hidden="true" />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  )
}

type DropdownMenuSeparatorProps = Omit<MenuPrimitive.Separator.Props, "className" | "style"> &
  StateOverrides

function DropdownMenuSeparator({ xstyle, className, style, ...props }: DropdownMenuSeparatorProps) {
  const sx = stylex.props(menuParts.separator, xstyle)
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type DropdownMenuShortcutProps = useRender.ComponentProps<"span"> & Overrides

function DropdownMenuShortcut({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: DropdownMenuShortcutProps) {
  const sx = stylex.props(menuParts.shortcut, xstyle)
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      "data-slot": "dropdown-menu-shortcut",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function DropdownMenuSub(props: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot {...props} />
}

type DropdownMenuSubTriggerProps = Omit<MenuPrimitive.SubmenuTrigger.Props, "className" | "style"> &
  StateOverrides & { inset?: boolean }

function DropdownMenuSubTrigger({
  xstyle,
  style,
  className,
  inset,
  children,
  ...props
}: DropdownMenuSubTriggerProps) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset || undefined}
      {...props}
      {...stateStyles(
        (state) => [
          menuParts.item,
          states.popupItem,
          inset && menuParts.inset,
          (state.highlighted || state.open) && states.itemHighlight,
          state.disabled && states.disabled,
          xstyle,
        ],
        { className, style, hook: "arene-icons" },
      )}
    >
      {children}
      <CaretRightIcon aria-hidden="true" {...stylex.props(menuParts.chevron)} />
    </MenuPrimitive.SubmenuTrigger>
  )
}

function DropdownMenuSubContent({
  xstyle,
  side = "right",
  sideOffset = 0,
  align = "start",
  alignOffset = submenuAlignOffset,
  ...props
}: DropdownMenuContentProps) {
  return (
    <DropdownMenuContent
      data-slot="dropdown-menu-sub-content"
      side={side}
      sideOffset={sideOffset}
      align={align}
      alignOffset={alignOffset}
      xstyle={[menuParts.subPopup, xstyle]}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuLinkItem,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  dropdownMenuStyles,
  type DropdownMenuCheckboxItemProps,
  type DropdownMenuContentProps,
  type DropdownMenuItemProps,
  type DropdownMenuLabelProps,
  type DropdownMenuLinkItemProps,
  type DropdownMenuProps,
  type DropdownMenuRadioItemProps,
  type DropdownMenuSeparatorProps,
  type DropdownMenuShortcutProps,
  type DropdownMenuSubTriggerProps,
}
