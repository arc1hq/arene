"use client"

import type { CSSProperties } from "react"
import { useRender } from "@base-ui/react/use-render"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { stateStyles } from "@ui/lib/state-styles"
import { popupSlide, states } from "@ui/theme/states"
import { color, duration, ease, layer, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  content: {
    zIndex: layer.popup,
    display: "flex",
    flexDirection: "column",
    gap: space.s2_5,
    width: "18rem",
    maxWidth: "var(--available-width)",
    borderRadius: radius.xl,
    padding: space.s2_5,
    fontSize: text.sm,
    lineHeight: leading.sm,
    transformOrigin: "var(--transform-origin)",
    transitionProperty: "opacity, transform",
    transitionDuration: {
      default: duration.fade,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.standard,
  },
  header: { display: "grid", rowGap: space.s0_5 },
  title: { fontWeight: 500 },
  description: { color: color.mutedForeground },
})

type Overrides = { xstyle?: StyleXStyles; className?: string }
type StateOverrides = Overrides & { style?: CSSProperties }

function Popover<Payload>(props: PopoverPrimitive.Root.Props<Payload>) {
  return <PopoverPrimitive.Root {...props} />
}

function PopoverTrigger<Payload>(props: PopoverPrimitive.Trigger.Props<Payload>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

function PopoverClose(props: PopoverPrimitive.Close.Props) {
  return <PopoverPrimitive.Close data-slot="popover-close" {...props} />
}

type PopoverContentProps = Omit<PopoverPrimitive.Popup.Props, "className" | "style"> &
  Pick<PopoverPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset"> &
  StateOverrides

function PopoverContent({
  xstyle,
  style,
  className,
  align = "center",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  ...props
}: PopoverContentProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        {...stylex.props(states.positioner)}
      >
        <PopoverPrimitive.Popup
          data-slot="popover-content"
          {...props}
          {...stateStyles(
            (state) => [
              states.popupSurface,
              styles.content,
              (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
                states.transparent,
              (state.transitionStatus === "starting" || state.transitionStatus === "ending") &&
                popupSlide[state.side],
              xstyle,
            ],
            { className, style },
          )}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  )
}

function PopoverHeader({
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
      "data-slot": "popover-header",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function PopoverTitle({ xstyle, className, ...props }: PopoverPrimitive.Title.Props & Overrides) {
  const sx = stylex.props(styles.title, xstyle)
  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
    />
  )
}

function PopoverDescription({
  xstyle,
  className,
  ...props
}: PopoverPrimitive.Description.Props & Overrides) {
  const sx = stylex.props(styles.description, xstyle)
  return (
    <PopoverPrimitive.Description
      data-slot="popover-description"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
    />
  )
}

export {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
}
