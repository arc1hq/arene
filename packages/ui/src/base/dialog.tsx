"use client"

import { useState } from "react"
import type { CSSProperties, ReactNode } from "react"
import { useRender } from "@base-ui/react/use-render"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { XIcon } from "@phosphor-icons/react/dist/csr/X"

import { Button } from "@ui/base/button"
import { modalExits, modalStyles } from "@ui/lib/modal-styles"
import { stateStyles } from "@ui/lib/state-styles"
import { states } from "@ui/theme/states"
import { width } from "@ui/theme/tokens.stylex"

const sizes = stylex.create({
  sm: { maxWidth: width.xs },
  default: { maxWidth: width.sm },
  lg: { maxWidth: width.lg },
  xl: { maxWidth: width.xl3 },
})

const dialogStyles = { base: [states.popupSurface, modalStyles.content], sizes }

type DialogSize = keyof typeof sizes

type DialogLabels = { close: string }

const defaultDialogLabels: DialogLabels = { close: "Close" }

type Overrides = { xstyle?: StyleXStyles; className?: string; style?: CSSProperties }

type DialogProps<Payload = unknown> = DialogPrimitive.Root.Props<Payload>

function Dialog<Payload>(props: DialogProps<Payload>) {
  return <DialogPrimitive.Root {...props} />
}

function DialogTrigger(props: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal(props: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal {...props} />
}

function DialogClose(props: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

type DialogOverlayProps = Omit<DialogPrimitive.Backdrop.Props, "className" | "style"> & Overrides

function DialogOverlay({ xstyle, className, style, ...props }: DialogOverlayProps) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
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

type DialogViewportProps = Omit<DialogPrimitive.Viewport.Props, "className" | "style"> & Overrides

function DialogViewport({ xstyle, className, style, ...props }: DialogViewportProps) {
  const sx = stylex.props(modalStyles.viewport, xstyle)
  return (
    <DialogPrimitive.Viewport
      data-slot="dialog-viewport"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type DialogContentProps = Omit<DialogPrimitive.Popup.Props, "className" | "style"> &
  Overrides & {
    size?: DialogSize
    showCloseButton?: boolean
    labels?: Partial<DialogLabels>
    overlayProps?: DialogOverlayProps
    viewportProps?: DialogViewportProps
  }

function DialogContent({
  xstyle,
  className,
  style,
  children,
  size = "default",
  showCloseButton = true,
  labels,
  overlayProps,
  viewportProps,
  ...props
}: DialogContentProps) {
  const { close } = { ...defaultDialogLabels, ...labels }
  return (
    <DialogPortal>
      <DialogOverlay {...overlayProps} />
      <DialogViewport {...viewportProps}>
        <DialogPrimitive.Popup
          data-slot="dialog-content"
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
          {children}
          {showCloseButton && (
            <DialogClose
              render={<Button variant="ghost" size="icon-sm" xstyle={modalStyles.close} />}
              aria-label={close}
            >
              <XIcon aria-hidden="true" />
            </DialogClose>
          )}
        </DialogPrimitive.Popup>
      </DialogViewport>
    </DialogPortal>
  )
}

type DialogHeaderProps = useRender.ComponentProps<"div"> & Overrides

function DialogHeader({ render, ref, style, xstyle, className, ...props }: DialogHeaderProps) {
  const sx = stylex.props(modalStyles.header, xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "dialog-header",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type DialogFooterProps = useRender.ComponentProps<"div"> &
  Overrides & { showCloseButton?: boolean; labels?: Partial<DialogLabels> }

function DialogFooter({
  render,
  ref,
  style,
  xstyle,
  className,
  children,
  showCloseButton = false,
  labels,
  ...props
}: DialogFooterProps) {
  const { close } = { ...defaultDialogLabels, ...labels }
  const sx = stylex.props(states.trayFooter, modalStyles.footer, xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "dialog-footer",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
      children: (
        <>
          {children}
          {showCloseButton && (
            <DialogClose render={<Button variant="outline" />}>{close}</DialogClose>
          )}
        </>
      ),
    },
  })
}

type DialogTitleProps = Omit<DialogPrimitive.Title.Props, "className" | "style"> & Overrides

function DialogTitle({ xstyle, className, style, ...props }: DialogTitleProps) {
  const sx = stylex.props(modalStyles.title, xstyle)
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type DialogDescriptionProps = Omit<DialogPrimitive.Description.Props, "className" | "style"> &
  Overrides

function DialogDescription({ xstyle, className, style, ...props }: DialogDescriptionProps) {
  const sx = stylex.props(modalStyles.description, xstyle)
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type DefinedDialogRootProps<Payload> = Omit<
  DialogPrimitive.Root.Props<Payload>,
  "children" | "handle" | "open" | "defaultOpen" | "triggerId" | "defaultTriggerId"
>

type DefinedDialog<Payload> = {
  open: (payload: Payload) => void
  close: () => void
  Root: (props: DefinedDialogRootProps<Payload>) => ReactNode
}

function defineDialog<Payload = void>(
  render: (payload: Payload) => ReactNode,
): DefinedDialog<Payload> {
  const handle = DialogPrimitive.createHandle<Payload>()

  function Root({ onOpenChange, onOpenChangeComplete, ...props }: DefinedDialogRootProps<Payload>) {
    const [mounted, setMounted] = useState(false)

    return (
      <DialogPrimitive.Root
        handle={handle}
        onOpenChange={(open, details) => {
          onOpenChange?.(open, details)
          if (open && !details.isCanceled) setMounted(true)
        }}
        onOpenChangeComplete={(open) => {
          onOpenChangeComplete?.(open)
          if (!open) setMounted(false)
        }}
        {...props}
      >
        {({ payload }) => (mounted ? render(payload as Payload) : null)}
      </DialogPrimitive.Root>
    )
  }

  return {
    open: (payload: Payload) => handle.openWithPayload(payload),
    close: () => handle.close(),
    Root,
  }
}

export {
  defaultDialogLabels,
  defineDialog,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  dialogStyles,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
  type DefinedDialog,
  type DialogContentProps,
  type DialogDescriptionProps,
  type DialogFooterProps,
  type DialogHeaderProps,
  type DialogLabels,
  type DialogOverlayProps,
  type DialogProps,
  type DialogSize,
  type DialogTitleProps,
  type DialogViewportProps,
}
