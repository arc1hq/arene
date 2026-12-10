"use client"

import type { ComponentProps, FocusEvent } from "react"
import { useState } from "react"
import {
  MessageScroller as MessageScrollerPrimitive,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
  type MessageScrollerDefaultScrollPosition,
  type MessageScrollerScrollAlign,
  type MessageScrollerScrollOptions,
  type MessageScrollerScrollable,
  type MessageScrollerVisibilityState,
} from "@shadcn/react/message-scroller"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { ArrowDownIcon } from "@phosphor-icons/react/dist/csr/ArrowDown"
import { ArrowUpIcon } from "@phosphor-icons/react/dist/csr/ArrowUp"

import { Button } from "@ui/base/button"
import { states } from "@ui/theme/states"
import { color, duration, ease, shadow, space } from "@ui/theme/tokens.stylex"

const scrollbarThumb = `color-mix(in oklab, ${color.mutedForeground} 35%, transparent)`

const styles = stylex.create({
  root: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    width: "100%",
    height: "100%",
    minHeight: 0,
    overflow: "hidden",
  },
  viewport: {
    width: "100%",
    height: "100%",
    minWidth: 0,
    minHeight: 0,
    overflowY: "auto",
    overscrollBehavior: "contain",
    contain: "content",
    borderRadius: "inherit",
    outlineStyle: "none",
    scrollbarWidth: "thin",
    scrollbarGutter: "stable",
    scrollbarColor: {
      default: `${scrollbarThumb} transparent`,
      ":is([data-autoscrolling])": "transparent transparent",
    },
    visibility: { default: null, ":is([data-pending-scroll])": "hidden" },
  },
  content: {
    display: "flex",
    flexDirection: "column",
    rowGap: space.s6,
    height: "max-content",
    minHeight: "100%",
    padding: space.s4,
  },
  item: {
    minWidth: 0,
    flexShrink: 0,
  },
  skipOffscreen: {
    contentVisibility: "auto",
    containIntrinsicSize: "auto 10rem",
  },
  button: {
    position: "absolute",
    left: "50%",
    translate: "-50% 0",
    scale: 1,
    boxShadow: {
      default: shadow.popup,
      ":focus-visible": `${shadow.popup}, ${shadow.ring}`,
    },
    transitionProperty:
      "color, background-color, border-color, box-shadow, opacity, transform, translate, scale",
    transitionDuration: {
      default: duration.move,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.decelerate,
  },
  buttonInactive: {
    opacity: 0,
    scale: 0.95,
    pointerEvents: "none",
  },
})

const directions = stylex.create({
  end: { insetBlockEnd: space.s4 },
  start: { insetBlockStart: space.s4 },
})

const inactiveDirections = stylex.create({
  end: { translate: "-50% 100%" },
  start: { translate: "-50% -100%" },
})

const messageScrollerStyles = {
  base: styles.root,
  focused: states.fieldFocusedInset,
  viewport: styles.viewport,
  content: styles.content,
  item: styles.item,
  skipOffscreen: styles.skipOffscreen,
  button: styles.button,
  buttonInactive: styles.buttonInactive,
  directions,
  inactiveDirections,
}

type MessageScrollerButtonDirection = keyof typeof directions

type Overrides = { xstyle?: StyleXStyles; className?: string }

type ButtonProps = ComponentProps<typeof Button>

const MessageScrollerProvider = MessageScrollerPrimitive.Provider

type MessageScrollerProps = Omit<
  ComponentProps<typeof MessageScrollerPrimitive.Root>,
  "className" | "ref"
> &
  Overrides

function isViewport(target: EventTarget) {
  return target instanceof Element && target.matches('[data-slot="message-scroller-viewport"]')
}

function MessageScroller({
  xstyle,
  className,
  style,
  onFocus,
  onBlur,
  ...props
}: MessageScrollerProps) {
  const [focused, setFocused] = useState(false)
  const sx = stylex.props(styles.root, focused && states.fieldFocusedInset, xstyle)
  return (
    <MessageScrollerPrimitive.Root
      data-slot="message-scroller"
      {...sx}
      {...props}
      onFocus={(event: FocusEvent<HTMLDivElement>) => {
        if (isViewport(event.target)) setFocused(event.target.matches(":focus-visible"))
        onFocus?.(event)
      }}
      onBlur={(event: FocusEvent<HTMLDivElement>) => {
        if (isViewport(event.target)) setFocused(false)
        onBlur?.(event)
      }}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type MessageScrollerViewportProps = Omit<
  ComponentProps<typeof MessageScrollerPrimitive.Viewport>,
  "className"
> &
  Overrides

function MessageScrollerViewport({
  xstyle,
  className,
  style,
  ...props
}: MessageScrollerViewportProps) {
  const sx = stylex.props(styles.viewport, xstyle)
  return (
    <MessageScrollerPrimitive.Viewport
      data-slot="message-scroller-viewport"
      {...sx}
      {...props}
      className={clsx("scroll-fade-y", sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type MessageScrollerContentProps = Omit<
  ComponentProps<typeof MessageScrollerPrimitive.Content>,
  "className"
> &
  Overrides

function MessageScrollerContent({
  xstyle,
  className,
  style,
  ...props
}: MessageScrollerContentProps) {
  const sx = stylex.props(styles.content, xstyle)
  return (
    <MessageScrollerPrimitive.Content
      data-slot="message-scroller-content"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type MessageScrollerItemProps = Omit<
  ComponentProps<typeof MessageScrollerPrimitive.Item>,
  "className"
> &
  Overrides

function MessageScrollerItem({ xstyle, className, style, ...props }: MessageScrollerItemProps) {
  const sx = stylex.props(styles.item, xstyle)
  return (
    <MessageScrollerPrimitive.Item
      data-slot="message-scroller-item"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type MessageScrollerButtonProps = Omit<
  ComponentProps<typeof MessageScrollerPrimitive.Button>,
  "className" | "render" | "direction"
> &
  Pick<ButtonProps, "variant" | "size" | "render" | "nativeButton"> &
  Overrides & { direction?: MessageScrollerButtonDirection }

function MessageScrollerButton({
  direction = "end",
  variant = "outline",
  size = "icon-sm",
  render,
  nativeButton,
  xstyle,
  className,
  children,
  ...props
}: MessageScrollerButtonProps) {
  const Icon = direction === "end" ? ArrowDownIcon : ArrowUpIcon
  return (
    <MessageScrollerPrimitive.Button
      data-slot="message-scroller-button"
      direction={direction}
      {...props}
      render={(buttonProps, state) => (
        <Button
          {...buttonProps}
          data-slot="message-scroller-button"
          variant={variant}
          size={size}
          render={render}
          nativeButton={nativeButton}
          xstyle={[
            styles.button,
            directions[direction],
            !state.active && styles.buttonInactive,
            !state.active && inactiveDirections[direction],
            xstyle,
          ]}
          className={className}
        />
      )}
    >
      {children ?? (
        <>
          <Icon aria-hidden="true" />
          <span {...stylex.props(states.srOnly)}>
            {direction === "end" ? "Scroll to latest" : "Scroll to start"}
          </span>
        </>
      )}
    </MessageScrollerPrimitive.Button>
  )
}

export {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  messageScrollerStyles,
  MessageScrollerViewport,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
  type MessageScrollerButtonDirection,
  type MessageScrollerButtonProps,
  type MessageScrollerContentProps,
  type MessageScrollerItemProps,
  type MessageScrollerProps,
  type MessageScrollerViewportProps,
  type MessageScrollerDefaultScrollPosition,
  type MessageScrollerScrollable,
  type MessageScrollerScrollAlign,
  type MessageScrollerScrollOptions,
  type MessageScrollerVisibilityState,
}
