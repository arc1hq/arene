"use client"

import { useRender } from "@base-ui/react/use-render"
import { createContext, use } from "react"
import type { CSSProperties } from "react"
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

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
  overlayHidden: { opacity: 0 },
  hidden: { transform: "var(--carbon-drawer-closed-transform)" },
  overlayEnding: { pointerEvents: "none" },
  swiping: { transitionDuration: "0s" },
  nested: { overflow: "hidden", filter: "brightness(0.95)" },
  nestedY: { height: "var(--carbon-drawer-stack-height)" },
  overlay: {
    position: { default: "fixed", "@supports (-webkit-touch-callout: none)": "absolute" },
    inset: 0,
    zIndex: layer.popup,
    minHeight: "100dvh",
    backgroundColor: color.overlay,
    backdropFilter: "blur(2px)",
    userSelect: "none",
    opacity:
      "max(var(--carbon-drawer-overlay-min-opacity, 0), calc(1 - var(--drawer-swipe-progress)))",
    transitionProperty: "opacity",
    transitionDuration: {
      default: duration.drawer,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.decelerate,
  },
  overlaySnapPoints: { "--carbon-drawer-overlay-min-opacity": "0.5" },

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
    marginBlockStart: "var(--carbon-drawer-inset, 0px)",
    marginBlockEnd: "var(--carbon-drawer-inset, 0px)",
    marginInlineStart: "var(--carbon-drawer-inset, 0px)",
    marginInlineEnd: "var(--carbon-drawer-inset, 0px)",
    boxShadow: shadow.popupLifted,
    fontSize: text.sm,
    lineHeight: leading.sm,
    userSelect: "none",
    willChange: "transform",
    interpolateSize: "allow-keywords",
    transform:
      "translate3d(var(--carbon-drawer-x, 0px), var(--carbon-drawer-y, 0px), 0) scale(var(--carbon-drawer-stack-scale))",
    transitionProperty: "transform, height, opacity, filter",
    transitionDuration: {
      default: duration.drawer,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.decelerate,

    "--carbon-drawer-peek": "1rem",
    "--carbon-drawer-stack-step": "0.05",
    "--carbon-drawer-stack-height": "var(--drawer-frontmost-height, var(--drawer-height, 0px))",
    "--carbon-drawer-stack-progress": "clamp(0, var(--drawer-swipe-progress), 1)",
    "--carbon-drawer-stack-peek-offset":
      "max(0px, calc((var(--nested-drawers) - var(--carbon-drawer-stack-progress)) * var(--carbon-drawer-peek)))",
    "--carbon-drawer-stack-scale-base":
      "max(0, calc(1 - (var(--nested-drawers) * var(--carbon-drawer-stack-step))))",
    "--carbon-drawer-stack-scale":
      "clamp(0, calc(var(--carbon-drawer-stack-scale-base) + (var(--carbon-drawer-stack-step) * var(--carbon-drawer-stack-progress))), 1)",
    "--carbon-drawer-stack-shrink": "calc(1 - var(--carbon-drawer-stack-scale))",

    "::after": {
      content: "''",
      position: "absolute",
      pointerEvents: "none",
      backgroundColor: `var(--carbon-drawer-bleed, ${color.popover})`,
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
    borderEndStartRadius: radius.xl2,
    borderEndEndRadius: radius.xl2,
    "--carbon-drawer-closed-transform":
      "translate3d(0, calc(-100% - var(--carbon-drawer-inset, 0px) - 2px), 0)",
    "--carbon-drawer-y":
      "calc(var(--drawer-snap-point-offset, 0px) + var(--drawer-swipe-movement-y, 0px) + var(--carbon-drawer-stack-peek-offset) + (var(--carbon-drawer-stack-shrink) * var(--carbon-drawer-stack-height)))",
    "::after": { insetBlockEnd: "100%" },
  },
  popupDown: {
    insetBlockEnd: 0,
    transformOrigin: "bottom",
    borderStartStartRadius: radius.xl2,
    borderStartEndRadius: radius.xl2,
    "--carbon-drawer-closed-transform":
      "translate3d(0, calc(100% + var(--carbon-drawer-inset, 0px) + 2px), 0)",
    "--carbon-drawer-y":
      "calc(var(--drawer-snap-point-offset, 0px) + var(--drawer-swipe-movement-y, 0px) - var(--carbon-drawer-stack-peek-offset) - (var(--carbon-drawer-stack-shrink) * var(--carbon-drawer-stack-height)))",
    "::after": { insetBlockStart: "100%" },
  },
  popupLeft: {
    insetInlineStart: 0,
    transformOrigin: "left",
    borderStartEndRadius: radius.xl2,
    borderEndEndRadius: radius.xl2,
    "--carbon-drawer-closed-transform":
      "translate3d(calc(-100% - var(--carbon-drawer-inset, 0px) - 2px), 0, 0)",
    "--carbon-drawer-x":
      "calc(var(--drawer-swipe-movement-x, 0px) + var(--carbon-drawer-stack-peek-offset) + (var(--carbon-drawer-stack-shrink) * 100%))",
    "::after": { insetInlineEnd: "100%" },
  },
  popupRight: {
    insetInlineEnd: 0,
    transformOrigin: "right",
    borderStartStartRadius: radius.xl2,
    borderEndStartRadius: radius.xl2,
    "--carbon-drawer-closed-transform":
      "translate3d(calc(100% + var(--carbon-drawer-inset, 0px) + 2px), 0, 0)",
    "--carbon-drawer-x":
      "calc(var(--drawer-swipe-movement-x, 0px) - var(--carbon-drawer-stack-peek-offset) - (var(--carbon-drawer-stack-shrink) * 100%))",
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
    display: "grid",
    rowGap: space.s1,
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
  title: { fontSize: text.base, lineHeight: leading.base, fontWeight: 500 },
  description: { color: color.mutedForeground, textWrap: "balance" },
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

type Overrides = { xstyle?: StyleXStyles; className?: string }
type StateOverrides = Overrides & { style?: CSSProperties }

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

type DrawerOverlayProps = Omit<DrawerPrimitive.Backdrop.Props, "className" | "style"> &
  StateOverrides

function DrawerOverlay({ xstyle, className, style, ...props }: DrawerOverlayProps) {
  const { hasSnapPoints } = use(DrawerContext)

  return (
    <DrawerPrimitive.Backdrop
      data-slot="drawer-overlay"
      data-snap-points={hasSnapPoints || undefined}
      {...props}
      {...stateStyles(
        (state) => [
          styles.overlay,
          hasSnapPoints && styles.overlaySnapPoints,
          (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
            styles.overlayHidden,
          state.transitionStatus === "ending" && styles.overlayEnding,
          xstyle,
        ],
        { className, style },
      )}
    />
  )
}

type DrawerViewportProps = Omit<DrawerPrimitive.Viewport.Props, "className"> & Overrides

function DrawerViewport({ xstyle, className, ...props }: DrawerViewportProps) {
  const { modal } = use(DrawerContext)
  const sx = stylex.props(styles.viewport, modal === true && styles.viewportModal, xstyle)

  return (
    <DrawerPrimitive.Viewport
      data-slot="drawer-viewport"
      data-modal={String(modal)}
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
    />
  )
}

function DrawerSwipeHandle({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"div"> & Overrides) {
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
  StateOverrides & {
    overlayProps?: DrawerOverlayProps
    viewportProps?: DrawerViewportProps
    bodyProps?: Omit<DrawerPrimitive.Content.Props, "className"> & Overrides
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
  const { xstyle: bodyXstyle, className: bodyClassName, ...restBodyProps } = bodyProps ?? {}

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
              (state.swiping || state.nestedDrawerSwiping) && styles.swiping,
              state.nestedDrawerOpen && styles.nested,
              state.nestedDrawerOpen && swipeAxis === "y" && styles.nestedY,
              xstyle,
              drawerPopup,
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
          >
            {children}
          </DrawerPrimitive.Content>
        </DrawerPrimitive.Popup>
      </DrawerViewport>
    </DrawerPortal>
  )
}

function DrawerHeader({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"div"> & Overrides) {
  const sx = stylex.props(styles.header, xstyle)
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

function DrawerFooter({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"div"> & Overrides) {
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

function DrawerTitle({ xstyle, className, ...props }: DrawerPrimitive.Title.Props & Overrides) {
  const sx = stylex.props(styles.title, xstyle)
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
    />
  )
}

function DrawerDescription({
  xstyle,
  className,
  ...props
}: DrawerPrimitive.Description.Props & Overrides) {
  const sx = stylex.props(styles.description, xstyle)
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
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
}
