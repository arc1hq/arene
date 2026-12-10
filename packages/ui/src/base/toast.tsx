"use client"

import type { CSSProperties, ReactNode } from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { CheckCircleIcon } from "@phosphor-icons/react/dist/csr/CheckCircle"
import { InfoIcon } from "@phosphor-icons/react/dist/csr/Info"
import { XCircleIcon } from "@phosphor-icons/react/dist/csr/XCircle"
import { WarningIcon } from "@phosphor-icons/react/dist/csr/Warning"
import { XIcon } from "@phosphor-icons/react/dist/csr/X"

import { Button } from "@ui/base/button"
import { Spinner } from "@ui/base/spinner"
import { VStack } from "@ui/base/stack"
import { stateStyles } from "@ui/lib/state-styles"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { states } from "@ui/theme/states"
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
  width,
} from "@ui/theme/tokens.stylex"

const toast = ToastPrimitive.createToastManager()

const styles = stylex.create({
  viewport: {
    position: "fixed",
    zIndex: layer.popup,
    insetBlockEnd: space.s4,
    insetInlineEnd: space.s4,
    insetInlineStart: { default: space.s4, [breakpoints.sm]: "auto" },
    width: { default: "auto", [breakpoints.sm]: "100%" },
    marginInline: { default: "auto", [breakpoints.sm]: 0 },
    maxWidth: width.sm,
    pointerEvents: "none",
    outlineStyle: "none",
  },
  stackOrder: {
    // oxlint-disable-next-line stylex/valid-styles
    zIndex: "calc(1000 - var(--toast-index))",
  },
  root: {
    position: "absolute",
    insetInlineEnd: 0,
    insetBlockEnd: 0,
    width: "100%",
    height: "var(--arene-toast-height)",
    transformOrigin: "bottom",
    borderRadius: radius.xl,
    boxShadow: {
      default: shadow.popupLifted,
      ":focus-visible": `${shadow.rowRing}, ${shadow.popupLifted}`,
    },
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    outlineOffset: 0,
    outlineColor: color.transparent,
    userSelect: "none",
    pointerEvents: "auto",
    willChange: "transform",
    "--arene-toast-gap": space.s3,
    "--arene-toast-peek": space.s3,
    "--arene-toast-height": "var(--toast-frontmost-height, var(--toast-height))",
    "--arene-toast-scale": "max(0, 1 - var(--toast-index) * 0.1)",
    "--arene-toast-shrink": "calc(1 - var(--arene-toast-scale))",
    "--arene-toast-offset-y":
      "calc(-1 * var(--toast-offset-y) - var(--toast-index) * var(--arene-toast-gap) + var(--toast-swipe-movement-y))",
    transform:
      "translateX(var(--toast-swipe-movement-x)) translateY(calc(var(--toast-swipe-movement-y) - var(--toast-index) * var(--arene-toast-peek) - var(--arene-toast-shrink) * var(--arene-toast-height))) scale(var(--arene-toast-scale))",
    transitionProperty: "transform, opacity, height",
    transitionDuration: {
      default: `${duration.stack}, ${duration.stack}, ${duration.modal}`,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: `${ease.decelerate}, ${ease.standard}, ${ease.standard}`,
    "::after": {
      content: '""',
      position: "absolute",
      insetBlockStart: "100%",
      insetInlineStart: 0,
      width: "100%",
      height: "calc(var(--arene-toast-gap) + 1px)",
    },
  },
  expanded: {
    height: "var(--toast-height)",
    transform: "translateX(var(--toast-swipe-movement-x)) translateY(var(--arene-toast-offset-y))",
  },
  starting: { transform: "translateY(150%)" },
  content: {
    display: "flex",
    height: "100%",
    alignItems: "center",
    gap: space.s3,
    overflow: "hidden",
    padding: space.s4,
    transitionProperty: "opacity",
    transitionDuration: {
      default: duration.stackFade,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.decelerate,
  },
  text: { minWidth: 0 },
  title: { fontSize: text.sm, lineHeight: leading.sm, fontWeight: 500 },
  description: { fontSize: text.sm, lineHeight: leading.sm, color: color.mutedForeground },
  action: { flexShrink: 0 },
  close: { flexShrink: 0, marginInlineEnd: `calc(-1 * ${space.s1_5})` },
  icon: { display: "flex", flexShrink: 0, "--arene-icon-size": space.s4 },
})

const tones = stylex.create({
  success: { color: color.success },
  info: { color: color.info },
  warning: { color: color.warning },
  error: { color: color.destructive },
  loading: {},
})

const exits = stylex.create({
  none: { transform: "translateY(150%)" },
  down: { transform: "translateY(calc(var(--toast-swipe-movement-y) + 150%))" },
  up: { transform: "translateY(calc(var(--toast-swipe-movement-y) - 150%))" },
  left: {
    transform:
      "translateX(calc(var(--toast-swipe-movement-x) - 150%)) translateY(var(--arene-toast-offset-y))",
  },
  right: {
    transform:
      "translateX(calc(var(--toast-swipe-movement-x) + 150%)) translateY(var(--arene-toast-offset-y))",
  },
})

type ToastType = keyof typeof tones

type ToastLabels = Record<ToastType | "close", string>

const defaultToastLabels: ToastLabels = {
  close: "Close",
  success: "Success",
  info: "Info",
  warning: "Warning",
  error: "Error",
  loading: "Loading",
}

type Overrides = { xstyle?: StyleXStyles; className?: string; style?: CSSProperties }

type ToastProviderProps = ToastPrimitive.Provider.Props

function ToastProvider(props: ToastProviderProps) {
  return <ToastPrimitive.Provider {...props} />
}

function ToastPortal(props: ToastPrimitive.Portal.Props) {
  return <ToastPrimitive.Portal data-slot="toast-portal" {...props} />
}

type ToastViewportProps = Omit<ToastPrimitive.Viewport.Props, "className" | "style"> & Overrides

function ToastViewport({ xstyle, className, style, ...props }: ToastViewportProps) {
  const sx = stylex.props(styles.viewport, xstyle)
  return (
    <ToastPrimitive.Viewport
      data-slot="toast-viewport"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type ToastProps = Omit<ToastPrimitive.Root.Props, "className" | "style"> & Overrides

function Toast({ xstyle, style, className, ...props }: ToastProps) {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      {...props}
      {...stateStyles(
        (state) => [
          states.popupSurface,
          styles.root,
          styles.stackOrder,
          state.expanded && styles.expanded,
          state.transitionStatus === "starting" && styles.starting,
          state.transitionStatus === "ending" &&
            !state.limited &&
            exits[state.swipeDirection ?? "none"],
          state.limited && states.transparent,
          xstyle,
        ],
        { className, style },
      )}
    />
  )
}

type ToastContentProps = Omit<ToastPrimitive.Content.Props, "className" | "style"> & Overrides

function ToastContent({ xstyle, style, className, ...props }: ToastContentProps) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      {...props}
      {...stateStyles(
        (state) => [styles.content, state.behind && !state.expanded && states.transparent, xstyle],
        { className, style },
      )}
    />
  )
}

type ToastTitleProps = Omit<ToastPrimitive.Title.Props, "className" | "style"> & Overrides

function ToastTitle({ xstyle, className, style, ...props }: ToastTitleProps) {
  const sx = stylex.props(styles.title, xstyle)
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type ToastDescriptionProps = Omit<ToastPrimitive.Description.Props, "className" | "style"> &
  Overrides

function ToastDescription({ xstyle, className, style, ...props }: ToastDescriptionProps) {
  const sx = stylex.props(styles.description, xstyle)
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type ToastActionProps = ToastPrimitive.Action.Props

function ToastAction({
  render = <Button variant="outline" size="sm" xstyle={styles.action} />,
  ...props
}: ToastActionProps) {
  return <ToastPrimitive.Action data-slot="toast-action" render={render} {...props} />
}

type ToastCloseProps = ToastPrimitive.Close.Props

function ToastClose({
  render = <Button variant="ghost" size="icon-sm" xstyle={styles.close} />,
  children,
  ...props
}: ToastCloseProps) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label={defaultToastLabels.close}
      render={render}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </ToastPrimitive.Close>
  )
}

const icons: Record<ToastType, ReactNode> = {
  success: <CheckCircleIcon aria-hidden="true" />,
  info: <InfoIcon aria-hidden="true" />,
  warning: <WarningIcon aria-hidden="true" />,
  error: <XCircleIcon aria-hidden="true" />,
  loading: <Spinner aria-hidden="true" />,
}

const isToastType = (type: string | undefined): type is ToastType =>
  type !== undefined && Object.hasOwn(icons, type)

type ToastIconProps = { type: ToastType | undefined; label?: string }

function ToastIcon({ type, label }: ToastIconProps) {
  if (!type) return null

  const sx = stylex.props(styles.icon, tones[type])
  return (
    <span data-slot="toast-icon" {...sx} className={clsx("arene-icons", sx.className)}>
      {icons[type]}
      <span {...stylex.props(states.srOnly)}>{label ?? defaultToastLabels[type]}</span>
    </span>
  )
}

function ToastList({ labels }: { labels: ToastLabels }) {
  const { toasts } = ToastPrimitive.useToastManager()

  return toasts.map((item) => {
    const type = isToastType(item.type) ? item.type : undefined
    return (
      <Toast key={item.id} toast={item}>
        <ToastContent>
          <ToastIcon type={type} label={type && labels[type]} />
          <VStack gap={1} grow xstyle={styles.text}>
            <ToastTitle />
            <ToastDescription />
          </VStack>
          <ToastAction />
          <ToastClose aria-label={labels.close} />
        </ToastContent>
      </Toast>
    )
  })
}

type ToasterProps = ToastPrimitive.Provider.Props & { labels?: Partial<ToastLabels> }

function Toaster({ children, toastManager = toast, labels, ...props }: ToasterProps) {
  return (
    <ToastProvider toastManager={toastManager} {...props}>
      {children}
      <ToastPortal>
        <ToastViewport>
          <ToastList labels={{ ...defaultToastLabels, ...labels }} />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  )
}

const createToastManager = ToastPrimitive.createToastManager
const useToastManager = ToastPrimitive.useToastManager

export {
  defaultToastLabels,
  isToastType,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastIcon,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  Toaster,
  createToastManager,
  toast,
  useToastManager,
  type ToastActionProps,
  type ToastCloseProps,
  type ToastContentProps,
  type ToastDescriptionProps,
  type ToastIconProps,
  type ToasterProps,
  type ToastLabels,
  type ToastProps,
  type ToastProviderProps,
  type ToastTitleProps,
  type ToastType,
  type ToastViewportProps,
}
