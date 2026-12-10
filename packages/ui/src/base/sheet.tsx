"use client"

import type { CSSProperties } from "react"
import { useRender } from "@base-ui/react/use-render"
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { XIcon } from "@phosphor-icons/react/dist/csr/X"

import { Button } from "@ui/base/button"
import { modalExits, modalStyles } from "@ui/lib/modal-styles"
import { stateStyles } from "@ui/lib/state-styles"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { states } from "@ui/theme/states"
import { duration, ease, layer, leading, shadow, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  hidden: { transform: "var(--arene-sheet-closed-transform)" },
  overlay: {
    transitionDuration: {
      default: duration.sheet,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.decelerate,
  },
  content: {
    position: "fixed",
    zIndex: layer.popup,
    display: "flex",
    flexDirection: "column",
    gap: space.s4,
    boxShadow: shadow.popupLifted,
    fontSize: text.sm,
    lineHeight: leading.sm,
    transitionProperty: "transform",
    transitionDuration: {
      default: duration.sheet,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.decelerate,
  },
  close: { position: "absolute", insetBlockStart: space.s2_5, insetInlineEnd: space.s2_5 },
  header: { padding: space.s4 },
  footer: {
    display: "flex",
    flexDirection: "column",
    gap: space.s2,
    marginBlockStart: "auto",
  },
})

const sides = stylex.create({
  top: {
    top: 0,
    insetInline: 0,
    height: "auto",
    "--arene-sheet-closed-transform": "translate3d(0, calc(-100% - 2px), 0)",
  },
  right: {
    right: 0,
    insetBlock: 0,
    height: "100%",
    width: { default: "75%", [breakpoints.md]: "24rem" },
    "--arene-sheet-closed-transform": "translate3d(calc(100% + 2px), 0, 0)",
  },
  bottom: {
    bottom: 0,
    insetInline: 0,
    height: "auto",
    "--arene-sheet-closed-transform": "translate3d(0, calc(100% + 2px), 0)",
  },
  left: {
    left: 0,
    insetBlock: 0,
    height: "100%",
    width: { default: "75%", [breakpoints.md]: "24rem" },
    "--arene-sheet-closed-transform": "translate3d(calc(-100% - 2px), 0, 0)",
  },
})

const sheetStyles = { base: [states.popupSurface, styles.content], sides }

type SheetSide = keyof typeof sides

type SheetLabels = { close: string }

const defaultSheetLabels: SheetLabels = { close: "Close" }

type Overrides = { xstyle?: StyleXStyles; className?: string; style?: CSSProperties }

type SheetProps<Payload = unknown> = SheetPrimitive.Root.Props<Payload>

function Sheet<Payload>(props: SheetProps<Payload>) {
  return <SheetPrimitive.Root {...props} />
}

function SheetTrigger(props: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetPortal(props: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal {...props} />
}

function SheetClose(props: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

type SheetOverlayProps = Omit<SheetPrimitive.Backdrop.Props, "className" | "style"> & Overrides

function SheetOverlay({ xstyle, className, style, ...props }: SheetOverlayProps) {
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      {...props}
      {...stateStyles(
        (state) => [
          modalStyles.overlay,
          styles.overlay,
          (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
            states.transparent,
          state.transitionStatus === "ending" && modalExits.sheet,
          xstyle,
        ],
        { className, style },
      )}
    />
  )
}

type SheetContentProps = Omit<SheetPrimitive.Popup.Props, "className" | "style"> &
  Overrides & {
    side?: SheetSide
    showCloseButton?: boolean
    labels?: Partial<SheetLabels>
    overlayProps?: SheetOverlayProps
  }

function SheetContent({
  xstyle,
  className,
  style,
  children,
  side = "right",
  showCloseButton = true,
  labels,
  overlayProps,
  ...props
}: SheetContentProps) {
  const { close } = { ...defaultSheetLabels, ...labels }
  return (
    <SheetPortal>
      <SheetOverlay {...overlayProps} />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-side={side}
        {...props}
        {...stateStyles(
          (state) => [
            states.popupSurface,
            styles.content,
            sides[side] ?? sides.right,
            (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
              styles.hidden,
            state.transitionStatus === "ending" && modalExits.sheet,
            xstyle,
          ],
          { className, style },
        )}
      >
        {children}
        {showCloseButton && (
          <SheetClose
            render={<Button variant="ghost" size="icon-sm" xstyle={styles.close} />}
            aria-label={close}
          >
            <XIcon aria-hidden="true" />
          </SheetClose>
        )}
      </SheetPrimitive.Popup>
    </SheetPortal>
  )
}

type SheetHeaderProps = useRender.ComponentProps<"div"> & Overrides

function SheetHeader({ render, ref, style, xstyle, className, ...props }: SheetHeaderProps) {
  const sx = stylex.props(modalStyles.header, styles.header, xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "sheet-header",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type SheetFooterProps = useRender.ComponentProps<"div"> & Overrides

function SheetFooter({ render, ref, style, xstyle, className, ...props }: SheetFooterProps) {
  const sx = stylex.props(states.trayFooter, styles.footer, xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "sheet-footer",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type SheetTitleProps = Omit<SheetPrimitive.Title.Props, "className" | "style"> & Overrides

function SheetTitle({ xstyle, className, style, ...props }: SheetTitleProps) {
  const sx = stylex.props(modalStyles.title, xstyle)
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type SheetDescriptionProps = Omit<SheetPrimitive.Description.Props, "className" | "style"> &
  Overrides

function SheetDescription({ xstyle, className, style, ...props }: SheetDescriptionProps) {
  const sx = stylex.props(modalStyles.description, xstyle)
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

export {
  defaultSheetLabels,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
  sheetStyles,
  type SheetContentProps,
  type SheetDescriptionProps,
  type SheetFooterProps,
  type SheetHeaderProps,
  type SheetLabels,
  type SheetOverlayProps,
  type SheetProps,
  type SheetSide,
  type SheetTitleProps,
}
