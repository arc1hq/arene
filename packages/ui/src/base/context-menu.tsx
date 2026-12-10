"use client"

import type { CSSProperties } from "react"
import { useRender } from "@base-ui/react/use-render"
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"

import { menuParts, menuStyles, submenuAlignOffset } from "@ui/lib/menu-styles"
import { stateStyles } from "@ui/lib/state-styles"
import { popupSlide, states } from "@ui/theme/states"

const styles = stylex.create({
  trigger: { userSelect: "none" },
})

const contextMenuStyles = menuStyles

type ItemVariant = "default" | "destructive"

type Overrides = { xstyle?: StyleXStyles; className?: string }

type StateOverrides = Overrides & { style?: CSSProperties }

type ContextMenuProps = ContextMenuPrimitive.Root.Props

function ContextMenu(props: ContextMenuProps) {
  return <ContextMenuPrimitive.Root {...props} />
}

function ContextMenuPortal(props: ContextMenuPrimitive.Portal.Props) {
  return <ContextMenuPrimitive.Portal {...props} />
}

type ContextMenuTriggerProps = Omit<ContextMenuPrimitive.Trigger.Props, "className" | "style"> &
  StateOverrides

function ContextMenuTrigger({ xstyle, className, style, ...props }: ContextMenuTriggerProps) {
  const sx = stylex.props(styles.trigger, xstyle)
  return (
    <ContextMenuPrimitive.Trigger
      data-slot="context-menu-trigger"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type ContextMenuContentProps = Omit<ContextMenuPrimitive.Popup.Props, "className" | "style"> &
  Pick<ContextMenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset"> &
  StateOverrides

function ContextMenuContent({
  xstyle,
  style,
  className,
  side = "right",
  sideOffset = 0,
  align = "start",
  alignOffset = 4,
  ...props
}: ContextMenuContentProps) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        {...stylex.props(states.positioner)}
      >
        <ContextMenuPrimitive.Popup
          data-slot="context-menu-content"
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
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPrimitive.Portal>
  )
}

function ContextMenuGroup(props: ContextMenuPrimitive.Group.Props) {
  return <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />
}

type ContextMenuLabelProps = Omit<ContextMenuPrimitive.GroupLabel.Props, "className" | "style"> &
  StateOverrides & { inset?: boolean }

function ContextMenuLabel({ xstyle, className, style, inset, ...props }: ContextMenuLabelProps) {
  const sx = stylex.props(menuParts.label, inset && menuParts.inset, xstyle)
  return (
    <ContextMenuPrimitive.GroupLabel
      data-slot="context-menu-label"
      data-inset={inset || undefined}
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type ContextMenuItemProps = Omit<ContextMenuPrimitive.Item.Props, "className" | "style"> &
  StateOverrides & { inset?: boolean; variant?: ItemVariant }

function ContextMenuItem({
  xstyle,
  style,
  className,
  inset,
  variant = "default",
  ...props
}: ContextMenuItemProps) {
  const destructive = variant === "destructive"
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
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

type ContextMenuCheckboxItemProps = Omit<
  ContextMenuPrimitive.CheckboxItem.Props,
  "className" | "style"
> &
  StateOverrides & { inset?: boolean }

function ContextMenuCheckboxItem({
  xstyle,
  style,
  className,
  inset,
  children,
  ...props
}: ContextMenuCheckboxItemProps) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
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
      <span data-slot="context-menu-checkbox-item-indicator" {...stylex.props(menuParts.indicator)}>
        <ContextMenuPrimitive.CheckboxItemIndicator>
          <CheckIcon aria-hidden="true" />
        </ContextMenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  )
}

function ContextMenuRadioGroup(props: ContextMenuPrimitive.RadioGroup.Props) {
  return <ContextMenuPrimitive.RadioGroup data-slot="context-menu-radio-group" {...props} />
}

type ContextMenuRadioItemProps = Omit<ContextMenuPrimitive.RadioItem.Props, "className" | "style"> &
  StateOverrides & { inset?: boolean }

function ContextMenuRadioItem({
  xstyle,
  style,
  className,
  inset,
  children,
  ...props
}: ContextMenuRadioItemProps) {
  return (
    <ContextMenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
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
      <span data-slot="context-menu-radio-item-indicator" {...stylex.props(menuParts.indicator)}>
        <ContextMenuPrimitive.RadioItemIndicator>
          <CheckIcon aria-hidden="true" />
        </ContextMenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  )
}

type ContextMenuSeparatorProps = Omit<ContextMenuPrimitive.Separator.Props, "className" | "style"> &
  StateOverrides

function ContextMenuSeparator({ xstyle, className, style, ...props }: ContextMenuSeparatorProps) {
  const sx = stylex.props(menuParts.separator, xstyle)
  return (
    <ContextMenuPrimitive.Separator
      data-slot="context-menu-separator"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type ContextMenuShortcutProps = useRender.ComponentProps<"span"> & Overrides

function ContextMenuShortcut({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: ContextMenuShortcutProps) {
  const sx = stylex.props(menuParts.shortcut, xstyle)
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      "data-slot": "context-menu-shortcut",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function ContextMenuSub(props: ContextMenuPrimitive.SubmenuRoot.Props) {
  return <ContextMenuPrimitive.SubmenuRoot {...props} />
}

type ContextMenuSubTriggerProps = Omit<
  ContextMenuPrimitive.SubmenuTrigger.Props,
  "className" | "style"
> &
  StateOverrides & { inset?: boolean }

function ContextMenuSubTrigger({
  xstyle,
  style,
  className,
  inset,
  children,
  ...props
}: ContextMenuSubTriggerProps) {
  return (
    <ContextMenuPrimitive.SubmenuTrigger
      data-slot="context-menu-sub-trigger"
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
    </ContextMenuPrimitive.SubmenuTrigger>
  )
}

function ContextMenuSubContent({
  xstyle,
  side = "right",
  sideOffset = 0,
  align = "start",
  alignOffset = submenuAlignOffset,
  ...props
}: ContextMenuContentProps) {
  return (
    <ContextMenuContent
      data-slot="context-menu-sub-content"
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
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuPortal,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
  contextMenuStyles,
  type ContextMenuCheckboxItemProps,
  type ContextMenuContentProps,
  type ContextMenuItemProps,
  type ContextMenuLabelProps,
  type ContextMenuProps,
  type ContextMenuRadioItemProps,
  type ContextMenuSeparatorProps,
  type ContextMenuShortcutProps,
  type ContextMenuSubTriggerProps,
  type ContextMenuTriggerProps,
}
