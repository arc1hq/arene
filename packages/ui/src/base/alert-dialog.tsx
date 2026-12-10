"use client"

import { createContext, use } from "react"
import type { ComponentProps, CSSProperties } from "react"
import { useRender } from "@base-ui/react/use-render"
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { Button } from "@ui/base/button"
import { modalExits, modalStyles } from "@ui/lib/modal-styles"
import { stateStyles } from "@ui/lib/state-styles"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { states } from "@ui/theme/states"
import { space, width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  header: { justifyItems: "center", textAlign: "center" },
  headerInline: {
    gridTemplateColumns: { default: null, [breakpoints.md]: "auto 1fr" },
    justifyItems: { default: "center", [breakpoints.md]: "start" },
    textAlign: { default: "center", [breakpoints.md]: "start" },
  },
  textColumn: { gridColumnStart: { default: null, [breakpoints.md]: 2 } },
  media: {
    width: space.s10,
    height: space.s10,
    marginBlockEnd: space.s3,
    "--arene-icon-size": space.s5,
  },
  mediaInline: {
    gridColumnStart: { default: null, [breakpoints.md]: 1 },
    gridRowStart: { default: null, [breakpoints.md]: "1" },
    gridRowEnd: { default: null, [breakpoints.md]: "span 2" },
    marginBlockEnd: { default: space.s3, [breakpoints.md]: 0 },
    marginInlineEnd: { default: null, [breakpoints.md]: space.s4 },
  },
  footerSplit: { display: "grid", gridTemplateColumns: "1fr 1fr" },
})

const sizes = stylex.create({
  default: { maxWidth: { default: width.xs, [breakpoints.md]: width.sm } },
  sm: { maxWidth: width.xs },
})

const alertDialogStyles = { base: [states.popupSurface, modalStyles.content], sizes }

type AlertDialogSize = keyof typeof sizes

const AlertDialogContext = createContext<{ size: AlertDialogSize }>({ size: "default" })

type Overrides = { xstyle?: StyleXStyles; className?: string; style?: CSSProperties }

type AlertDialogProps<Payload = unknown> = AlertDialogPrimitive.Root.Props<Payload>

function AlertDialog<Payload>(props: AlertDialogProps<Payload>) {
  return <AlertDialogPrimitive.Root {...props} />
}

function AlertDialogTrigger(props: AlertDialogPrimitive.Trigger.Props) {
  return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
}

function AlertDialogPortal(props: AlertDialogPrimitive.Portal.Props) {
  return <AlertDialogPrimitive.Portal {...props} />
}

type AlertDialogOverlayProps = Omit<AlertDialogPrimitive.Backdrop.Props, "className" | "style"> &
  Overrides

function AlertDialogOverlay({ xstyle, className, style, ...props }: AlertDialogOverlayProps) {
  return (
    <AlertDialogPrimitive.Backdrop
      data-slot="alert-dialog-overlay"
      {...props}
      {...stateStyles(
        (state) => [
          modalStyles.overlay,
          (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
            states.transparent,
          state.transitionStatus === "ending" && modalExits.modal,
          xstyle,
        ],
        { className, style },
      )}
    />
  )
}

type AlertDialogViewportProps = Omit<AlertDialogPrimitive.Viewport.Props, "className" | "style"> &
  Overrides

function AlertDialogViewport({ xstyle, className, style, ...props }: AlertDialogViewportProps) {
  const sx = stylex.props(modalStyles.viewport, xstyle)
  return (
    <AlertDialogPrimitive.Viewport
      data-slot="alert-dialog-viewport"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type AlertDialogContentProps = Omit<AlertDialogPrimitive.Popup.Props, "className" | "style"> &
  Overrides & {
    size?: AlertDialogSize
    overlayProps?: AlertDialogOverlayProps
    viewportProps?: AlertDialogViewportProps
  }

function AlertDialogContent({
  xstyle,
  className,
  style,
  size = "default",
  overlayProps,
  viewportProps,
  children,
  ...props
}: AlertDialogContentProps) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay {...overlayProps} />
      <AlertDialogViewport {...viewportProps}>
        <AlertDialogPrimitive.Popup
          data-slot="alert-dialog-content"
          data-size={size}
          {...props}
          {...stateStyles(
            (state) => [
              states.popupSurface,
              modalStyles.content,
              sizes[size],
              (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
                states.popupTransparent,
              state.transitionStatus === "ending" && modalExits.modal,
              xstyle,
            ],
            { className, style },
          )}
        >
          <AlertDialogContext value={{ size }}>{children}</AlertDialogContext>
        </AlertDialogPrimitive.Popup>
      </AlertDialogViewport>
    </AlertDialogPortal>
  )
}

type AlertDialogHeaderProps = useRender.ComponentProps<"div"> & Overrides

function AlertDialogHeader({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: AlertDialogHeaderProps) {
  const { size } = use(AlertDialogContext)
  const sx = stylex.props(
    modalStyles.header,
    styles.header,
    size === "default" && styles.headerInline,
    xstyle,
  )
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "alert-dialog-header",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type AlertDialogMediaProps = useRender.ComponentProps<"div"> & Overrides

function AlertDialogMedia({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: AlertDialogMediaProps) {
  const { size } = use(AlertDialogContext)
  const sx = stylex.props(
    states.iconTile,
    styles.media,
    size === "default" && styles.mediaInline,
    xstyle,
  )
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "alert-dialog-media",
      ...sx,
      ...props,
      className: clsx("arene-icons", sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type AlertDialogTitleProps = Omit<AlertDialogPrimitive.Title.Props, "className" | "style"> &
  Overrides

function AlertDialogTitle({ xstyle, className, style, ...props }: AlertDialogTitleProps) {
  const { size } = use(AlertDialogContext)
  const sx = stylex.props(modalStyles.title, size === "default" && styles.textColumn, xstyle)
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type AlertDialogDescriptionProps = Omit<
  AlertDialogPrimitive.Description.Props,
  "className" | "style"
> &
  Overrides

function AlertDialogDescription({
  xstyle,
  className,
  style,
  ...props
}: AlertDialogDescriptionProps) {
  const { size } = use(AlertDialogContext)
  const sx = stylex.props(modalStyles.description, size === "default" && styles.textColumn, xstyle)
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type AlertDialogFooterProps = useRender.ComponentProps<"div"> & Overrides

function AlertDialogFooter({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: AlertDialogFooterProps) {
  const { size } = use(AlertDialogContext)
  const sx = stylex.props(
    states.trayFooter,
    modalStyles.footer,
    size === "sm" && styles.footerSplit,
    xstyle,
  )
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "alert-dialog-footer",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type AlertDialogActionProps = ComponentProps<typeof Button>

function AlertDialogAction(props: AlertDialogActionProps) {
  return <Button data-slot="alert-dialog-action" {...props} />
}

type AlertDialogCancelProps = AlertDialogPrimitive.Close.Props &
  Pick<ComponentProps<typeof Button>, "variant" | "size" | "xstyle">

function AlertDialogCancel({
  variant = "outline",
  size,
  xstyle,
  ...props
}: AlertDialogCancelProps) {
  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-cancel"
      render={
        <Button data-slot="alert-dialog-cancel" variant={variant} size={size} xstyle={xstyle} />
      }
      {...props}
    />
  )
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  alertDialogStyles,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertDialogViewport,
  type AlertDialogActionProps,
  type AlertDialogCancelProps,
  type AlertDialogContentProps,
  type AlertDialogDescriptionProps,
  type AlertDialogFooterProps,
  type AlertDialogHeaderProps,
  type AlertDialogMediaProps,
  type AlertDialogOverlayProps,
  type AlertDialogProps,
  type AlertDialogSize,
  type AlertDialogTitleProps,
  type AlertDialogViewportProps,
}
