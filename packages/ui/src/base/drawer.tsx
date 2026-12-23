"use client"

import { createContext, use } from "react"
import type { CSSProperties } from "react"
import { useRender } from "@base-ui/react/use-render"
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { modalStyles } from "@ui/lib/modal-styles"
import { stateStyles } from "@ui/lib/state-styles"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { drawerPopup } from "@ui/theme/markers.stylex"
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
} from "@ui/theme/tokens.stylex"

type SwipeDirection = NonNullable<DrawerPrimitive.Root.Props["swipeDirection"]>
type SwipeAxis = "x" | "y"

const styles = stylex.create({
  hidden: { transform: "var(--arene-drawer-closed-transform)" },
  overlayEnding: { pointerEvents: "none" },
  nested: { overflow: "hidden", filter: "brightness(0.95)" },
  nestedY: { height: "var(--arene-drawer-stack-height)" },
  overlay: {
    position: { default: "fixed", "@supports (-webkit-touch-callout: none)": "absolute" },
    minHeight: "100dvh",
    userSelect: "none",
    opacity:
      "max(var(--arene-drawer-overlay-min-opacity, 0), calc(1 - var(--drawer-swipe-progress)))",
    transitionDuration: {
      default: duration.drawer,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.decelerate,
    "--arene-drawer-exit-duration": duration.drawerExit,
    "--arene-drawer-exit-ease": ease.exit,
  },
  overlaySnapPoints: { "--arene-drawer-overlay-min-opacity": "0.5" },

  viewport: {
    position: "fixed",
    inset: 0,
    zIndex: layer.popup,
    pointerEvents: "none",
    userSelect: "none",
  },
  viewportModal: { pointerEvents: "auto" },

  popup: {
    position: "fixed",
    zIndex: layer.popup,
    pointerEvents: "auto",
    display: "flex",
    minHeight: 0,
    height: "var(--drawer-height, auto)",
    marginBlockStart: "var(--arene-drawer-inset, 0px)",
    marginBlockEnd: "var(--arene-drawer-inset, 0px)",
    marginInlineStart: "var(--arene-drawer-inset, 0px)",
    marginInlineEnd: "var(--arene-drawer-inset, 0px)",
    boxShadow: shadow.popupLifted,
    fontSize: text.sm,
    lineHeight: leading.sm,
    userSelect: "none",
    willChange: "transform",
    interpolateSize: "allow-keywords",
    transform:
      "translate3d(var(--arene-drawer-x, 0px), var(--arene-drawer-y, 0px), 0) scale(var(--arene-drawer-stack-scale))",
    transitionProperty: "transform, height, opacity, filter",
    transitionDuration: {
      default: duration.drawer,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.decelerate,
    "--arene-drawer-exit-duration": duration.drawerExit,
    "--arene-drawer-exit-ease": ease.exit,

    "--arene-drawer-peek": "1rem",
    "--arene-drawer-stack-step": "0.05",
    "--arene-drawer-stack-height": "var(--drawer-frontmost-height, var(--drawer-height, 0px))",
    "--arene-drawer-stack-progress": "clamp(0, var(--drawer-swipe-progress), 1)",
    "--arene-drawer-stack-peek-offset":
      "max(0px, calc((var(--nested-drawers) - var(--arene-drawer-stack-progress)) * var(--arene-drawer-peek)))",
    "--arene-drawer-stack-scale-base":
      "max(0, calc(1 - (var(--nested-drawers) * var(--arene-drawer-stack-step))))",
    "--arene-drawer-stack-scale":
      "clamp(0, calc(var(--arene-drawer-stack-scale-base) + (var(--arene-drawer-stack-step) * var(--arene-drawer-stack-progress))), 1)",
    "--arene-drawer-stack-shrink": "calc(1 - var(--arene-drawer-stack-scale))",

    "::after": {
      content: "''",
      position: "absolute",
      pointerEvents: "none",
      backgroundColor: `var(--arene-drawer-bleed, ${color.surfaceContainerHigh})`,
    },
  },

  popupY: {
    insetInline: 0,
    flexDirection: "column",
    maxHeight: `calc(100dvh - ${space.s24})`,
    "::after": { insetInline: 0, height: space.s12 },
  },
  popupYSnapPoints: { height: "100dvh", maxHeight: "100dvh" },
  popupX: {
    insetBlock: 0,
    flexDirection: "row",
    width: { default: "75%", [breakpoints.md]: "24rem" },
    "::after": { insetBlock: 0, width: space.s12 },
  },

  popupUp: {
    insetBlockStart: 0,
    transformOrigin: "top",
    borderEndStartRadius: radius.xl,
    borderEndEndRadius: radius.xl,
    "--arene-drawer-closed-transform":
      "translate3d(0, calc(-100% - var(--arene-drawer-inset, 0px) - 2px), 0)",
    "--arene-drawer-y":
      "calc(var(--drawer-snap-point-offset, 0px) + var(--drawer-swipe-movement-y, 0px) + var(--arene-drawer-stack-peek-offset) + (var(--arene-drawer-stack-shrink) * var(--arene-drawer-stack-height)))",
    "::after": { insetBlockEnd: "100%" },
  },
  popupDown: {
    insetBlockEnd: 0,
    transformOrigin: "bottom",
    borderStartStartRadius: radius.xl,
    borderStartEndRadius: radius.xl,
    "--arene-drawer-closed-transform":
      "translate3d(0, calc(100% + var(--arene-drawer-inset, 0px) + 2px), 0)",
    "--arene-drawer-y":
      "calc(var(--drawer-snap-point-offset, 0px) + var(--drawer-swipe-movement-y, 0px) - var(--arene-drawer-stack-peek-offset) - (var(--arene-drawer-stack-shrink) * var(--arene-drawer-stack-height)))",
    "::after": { insetBlockStart: "100%" },
  },
  popupLeft: {
    insetInlineStart: 0,
    transformOrigin: "left",
    borderStartEndRadius: radius.xl,
    borderEndEndRadius: radius.xl,
    "--arene-drawer-closed-transform":
      "translate3d(calc(-100% - var(--arene-drawer-inset, 0px) - 2px), 0, 0)",
    "--arene-drawer-x":
      "calc(var(--drawer-swipe-movement-x, 0px) + var(--arene-drawer-stack-peek-offset) + (var(--arene-drawer-stack-shrink) * 100%))",
    "::after": { insetInlineEnd: "100%" },
  },
  popupRight: {
    insetInlineEnd: 0,
    transformOrigin: "right",
    borderStartStartRadius: radius.xl,
    borderEndStartRadius: radius.xl,
    "--arene-drawer-closed-transform":
      "translate3d(calc(100% + var(--arene-drawer-inset, 0px) + 2px), 0, 0)",
    "--arene-drawer-x":
      "calc(var(--drawer-swipe-movement-x, 0px) - var(--arene-drawer-stack-peek-offset) - (var(--arene-drawer-stack-shrink) * 100%))",
    "::after": { insetInlineStart: "100%" },
  },

  content: {
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    minHeight: 0,
    overflow: "hidden",
    overscrollBehavior: "contain",
    borderRadius: "inherit",
    userSelect: {
      default: "text",
      [stylex.when.ancestor("[data-swiping]", drawerPopup)]: "none",
    },
    opacity: {
      default: 1,
      [stylex.when.ancestor(
        ":not([data-nested-drawer-swiping])[data-nested-drawer-open]",
        drawerPopup,
      )]: 0,
    },
    transitionProperty: "opacity",
    transitionDuration: {
      default: duration.panel,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.decelerate,
  },

  handle: {
    position: "relative",
    zIndex: layer.overlay,
    display: "flex",
    flexShrink: 0,
    cursor: { default: "grab", ":active": "grabbing" },
    opacity: {
      default: 1,
      [stylex.when.ancestor(
        ":not([data-nested-drawer-swiping])[data-nested-drawer-open]",
        drawerPopup,
      )]: 0,
    },
    transitionProperty: "opacity",
    transitionDuration: { default: duration.move, "@media (prefers-reduced-motion: reduce)": "0s" },
    transitionTimingFunction: ease.standard,
    "::after": {
      content: "''",
      display: "block",
      flexShrink: 0,
      borderRadius: radius.full,
      backgroundColor: color.muted,
    },
  },
  handleY: {
    height: space.s3,
    width: "100%",
    justifyContent: "center",
    "::after": { height: space.s1, width: space.s24 },
  },
  handleX: {
    width: space.s3,
    height: "100%",
    alignItems: "center",
    "::after": { width: space.s1, height: space.s24 },
  },
  handleUp: { alignItems: "flex-start", order: 1 },
  handleDown: { alignItems: "flex-end" },
  handleLeft: { justifyContent: "flex-start", order: 1 },
  handleRight: { justifyContent: "flex-end" },

  header: {
    flexShrink: 0,
    paddingInline: space.s4,
    paddingBlockStart: space.s4,
  },
  footer: {
    display: "flex",
    flexShrink: 0,
    flexDirection: { default: "column-reverse", [breakpoints.md]: "row" },
    justifyContent: { default: null, [breakpoints.md]: "flex-end" },
    gap: space.s2,
    marginBlockStart: "auto",
  },
})

const popupDirections = {
  up: styles.popupUp,
  right: styles.popupRight,
  down: styles.popupDown,
  left: styles.popupLeft,
} satisfies Record<SwipeDirection, StyleXStyles>

const handleDirections = {
  up: styles.handleUp,
  right: styles.handleRight,
  down: styles.handleDown,
  left: styles.handleLeft,
} satisfies Record<SwipeDirection, StyleXStyles>

const axisOf = (direction: SwipeDirection): SwipeAxis =>
  direction === "down" || direction === "up" ? "y" : "x"

type DrawerContextValue = {
  hasSnapPoints: boolean
  modal: NonNullable<DrawerPrimitive.Root.Props["modal"]>
  showSwipeHandle: boolean
  swipeDirection: SwipeDirection
  swipeAxis: SwipeAxis
}

const DrawerContext = createContext<DrawerContextValue>({
  hasSnapPoints: false,
  modal: true,
  showSwipeHandle: false,
  swipeDirection: "down",
  swipeAxis: "y",
})

type Overrides = { xstyle?: StyleXStyles; className?: string; style?: CSSProperties }

type DrawerProps<Payload> = DrawerPrimitive.Root.Props<Payload> & {
  showSwipeHandle?: boolean
}

function Drawer<Payload>({
  modal = true,
  showSwipeHandle = false,
  snapPoints,
  swipeDirection = "down",
  ...props
}: DrawerProps<Payload>) {
  const hasSnapPoints = snapPoints != null && snapPoints.length > 0

  return (
    <DrawerContext
      value={{
        hasSnapPoints,
        modal,
        showSwipeHandle,
        swipeDirection,
        swipeAxis: axisOf(swipeDirection),
      }}
    >
      <DrawerPrimitive.Root
        modal={modal}
        snapPoints={snapPoints}
        swipeDirection={swipeDirection}
        {...props}
      />
    </DrawerContext>
  )
}

function DrawerTrigger(props: DrawerPrimitive.Trigger.Props) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />
}

function DrawerPortal(props: DrawerPrimitive.Portal.Props) {
  return <DrawerPrimitive.Portal {...props} />
}

function DrawerClose(props: DrawerPrimitive.Close.Props) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />
}

type DrawerOverlayProps = Omit<DrawerPrimitive.Backdrop.Props, "className" | "style"> & Overrides

function DrawerOverlay({ xstyle, className, style, ...props }: DrawerOverlayProps) {
  const { hasSnapPoints } = use(DrawerContext)

  return (
    <DrawerPrimitive.Backdrop
      data-slot="drawer-overlay"
      data-snap-points={hasSnapPoints || undefined}
      {...props}
      {...stateStyles(
        (state) => [
          modalStyles.overlay,
          styles.overlay,
          hasSnapPoints && styles.overlaySnapPoints,
          (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
            states.transparent,
          state.transitionStatus === "ending" && styles.overlayEnding,
          xstyle,
        ],
        { className, style },
      )}
    />
  )
}

type DrawerViewportProps = Omit<DrawerPrimitive.Viewport.Props, "className" | "style"> & Overrides

function DrawerViewport({ xstyle, className, style, ...props }: DrawerViewportProps) {
  const { modal } = use(DrawerContext)
  const sx = stylex.props(styles.viewport, modal === true && styles.viewportModal, xstyle)

  return (
    <DrawerPrimitive.Viewport
      data-slot="drawer-viewport"
      data-modal={String(modal)}
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type DrawerSwipeHandleProps = useRender.ComponentProps<"div"> & Overrides

function DrawerSwipeHandle({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: DrawerSwipeHandleProps) {
  const { swipeAxis, swipeDirection } = use(DrawerContext)
  const sx = stylex.props(
    styles.handle,
    swipeAxis === "y" ? styles.handleY : styles.handleX,
    handleDirections[swipeDirection],
    xstyle,
  )

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "drawer-swipe-handle",
      "aria-hidden": "true",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type DrawerContentProps = Omit<DrawerPrimitive.Popup.Props, "className" | "style"> &
  Overrides & {
    overlayProps?: DrawerOverlayProps
    viewportProps?: DrawerViewportProps
    bodyProps?: Omit<DrawerPrimitive.Content.Props, "className" | "style"> & Overrides
  }

function DrawerContent({
  xstyle,
  className,
  style,
  children,
  overlayProps,
  viewportProps,
  bodyProps,
  ...props
}: DrawerContentProps) {
  const { hasSnapPoints, modal, showSwipeHandle, swipeAxis, swipeDirection } = use(DrawerContext)
  const {
    xstyle: bodyXstyle,
    className: bodyClassName,
    style: bodyStyle,
    ...restBodyProps
  } = bodyProps ?? {}

  const bodySx = stylex.props(styles.content, bodyXstyle)

  return (
    <DrawerPortal>
      {modal === true && <DrawerOverlay {...overlayProps} />}
      <DrawerViewport {...viewportProps}>
        <DrawerPrimitive.Popup
          data-slot="drawer-popup"
          data-swipe-axis={swipeAxis}
          data-snap-points={hasSnapPoints || undefined}
          {...props}
          {...stateStyles(
            (state) => [
              states.popupSurface,
              styles.popup,
              swipeAxis === "y" ? styles.popupY : styles.popupX,
              swipeAxis === "y" && hasSnapPoints && styles.popupYSnapPoints,
              popupDirections[swipeDirection],
              (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
                styles.hidden,
              (state.swiping || state.nestedDrawerSwiping) && states.instant,
              state.nestedDrawerOpen && styles.nested,
              state.nestedDrawerOpen && swipeAxis === "y" && styles.nestedY,
              drawerPopup,
              xstyle,
            ],
            { className, style },
          )}
        >
          {showSwipeHandle && <DrawerSwipeHandle />}
          <DrawerPrimitive.Content
            data-slot="drawer-content"
            {...bodySx}
            {...restBodyProps}
            className={clsx(bodySx.className, bodyClassName)}
            style={{ ...bodySx.style, ...bodyStyle }}
          >
            {children}
          </DrawerPrimitive.Content>
        </DrawerPrimitive.Popup>
      </DrawerViewport>
    </DrawerPortal>
  )
}

type DrawerHeaderProps = useRender.ComponentProps<"div"> & Overrides

function DrawerHeader({ render, ref, style, xstyle, className, ...props }: DrawerHeaderProps) {
  const sx = stylex.props(modalStyles.header, styles.header, xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "drawer-header",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type DrawerFooterProps = useRender.ComponentProps<"div"> & Overrides

function DrawerFooter({ render, ref, style, xstyle, className, ...props }: DrawerFooterProps) {
  const sx = stylex.props(states.trayFooter, styles.footer, xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "drawer-footer",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type DrawerTitleProps = Omit<DrawerPrimitive.Title.Props, "className" | "style"> & Overrides

function DrawerTitle({ xstyle, className, style, ...props }: DrawerTitleProps) {
  const sx = stylex.props(modalStyles.title, xstyle)
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type DrawerDescriptionProps = Omit<DrawerPrimitive.Description.Props, "className" | "style"> &
  Overrides

function DrawerDescription({ xstyle, className, style, ...props }: DrawerDescriptionProps) {
  const sx = stylex.props(modalStyles.description, xstyle)
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

export {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  DrawerPortal,
  DrawerSwipeHandle,
  DrawerTitle,
  DrawerTrigger,
  DrawerViewport,
  type DrawerContentProps,
  type DrawerDescriptionProps,
  type DrawerFooterProps,
  type DrawerHeaderProps,
  type DrawerOverlayProps,
  type DrawerProps,
  type DrawerSwipeHandleProps,
  type DrawerTitleProps,
  type DrawerViewportProps,
}
