"use client"

import type { MouseEvent } from "react"
import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { CaretLeftIcon } from "@phosphor-icons/react/dist/csr/CaretLeft"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"
import { DotsThreeIcon } from "@phosphor-icons/react/dist/csr/DotsThree"

import { buttonStyles, type ButtonSize } from "@ui/base/button"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { states } from "@ui/theme/states"
import { space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  nav: {
    display: "flex",
    justifyContent: "center",
    width: "100%",
    marginInline: "auto",
  },
  content: {
    display: "flex",
    alignItems: "center",
    gap: space.s0_5,
    listStyleType: "none",
  },
  item: { display: "flex" },
  ellipsis: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: space.s8,
    height: space.s8,
    "--arene-icon-size": space.s4,
  },
  text: {
    position: { default: "absolute", [breakpoints.sm]: "static" },
    width: { default: 1, [breakpoints.sm]: "auto" },
    height: { default: 1, [breakpoints.sm]: "auto" },
    margin: { default: -1, [breakpoints.sm]: 0 },
    overflow: { default: "hidden", [breakpoints.sm]: "visible" },
    clipPath: { default: "inset(50%)", [breakpoints.sm]: "none" },
    whiteSpace: "nowrap",
  },
})

const paginationStyles = {
  nav: styles.nav,
  content: styles.content,
  item: styles.item,
  ellipsis: styles.ellipsis,
  text: styles.text,
  disabled: states.disabledFocusable,
}

type Overrides = { xstyle?: StyleXStyles; className?: string }

type PaginationProps = useRender.ComponentProps<"nav"> & Overrides

function Pagination({ render, ref, style, xstyle, className, ...props }: PaginationProps) {
  const sx = stylex.props(styles.nav, xstyle)
  return useRender({
    defaultTagName: "nav",
    render,
    ref,
    props: {
      "aria-label": "pagination",
      "data-slot": "pagination",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function PaginationContent({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"ul"> & Overrides) {
  const sx = stylex.props(styles.content, xstyle)
  return useRender({
    defaultTagName: "ul",
    render,
    ref,
    props: {
      "data-slot": "pagination-content",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function PaginationItem({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"li"> & Overrides) {
  const sx = stylex.props(styles.item, xstyle)
  return useRender({
    defaultTagName: "li",
    render,
    ref,
    props: {
      "data-slot": "pagination-item",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type PaginationLinkState = { active: boolean; disabled: boolean }

type PaginationLinkProps = useRender.ComponentProps<"a", PaginationLinkState> & {
  isActive?: boolean
  disabled?: boolean
  size?: ButtonSize
  xstyle?: StyleXStyles
}

function PaginationLink({
  isActive = false,
  disabled = false,
  size = "icon",
  xstyle,
  className,
  style,
  href,
  onClick,
  render,
  ...props
}: PaginationLinkProps) {
  const variant = isActive ? "outline" : "ghost"
  const sx = stylex.props(
    buttonStyles.base,
    buttonStyles.pressable,
    buttonStyles.variants[variant],
    buttonStyles.sizes[size],
    disabled && states.disabledFocusable,
    xstyle,
  )
  return useRender({
    defaultTagName: "a",
    render,
    state: { active: isActive, disabled },
    stateAttributesMapping: {
      active: (active) => (active ? { "data-active": "true" } : null),
      disabled: (value) => (value ? { "data-disabled": "" } : null),
    },
    props: {
      "aria-current": isActive ? "page" : undefined,
      "data-slot": "pagination-link",
      "data-variant": variant,
      "data-size": size,
      ...sx,
      ...props,
      ...(disabled ? { role: "link", "aria-disabled": "true", tabIndex: -1 } : { href }),
      onClick: (event: MouseEvent<HTMLAnchorElement>) => {
        if (disabled) {
          event.preventDefault()
          return
        }
        onClick?.(event)
      },
      className: clsx("arene-icons", sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type PaginationDirectionProps = PaginationLinkProps & {
  text?: string
}

function PaginationPrevious({
  text = "Previous",
  size = "default",
  xstyle,
  ...props
}: PaginationDirectionProps) {
  return (
    <PaginationLink size={size} xstyle={[buttonStyles.iconStart[size], xstyle]} {...props}>
      <CaretLeftIcon aria-hidden="true" />
      <span data-slot="pagination-previous-text" {...stylex.props(styles.text)}>
        {text}
      </span>
    </PaginationLink>
  )
}

function PaginationNext({
  text = "Next",
  size = "default",
  xstyle,
  ...props
}: PaginationDirectionProps) {
  return (
    <PaginationLink size={size} xstyle={[buttonStyles.iconEnd[size], xstyle]} {...props}>
      <span data-slot="pagination-next-text" {...stylex.props(styles.text)}>
        {text}
      </span>
      <CaretRightIcon aria-hidden="true" />
    </PaginationLink>
  )
}

function PaginationEllipsis({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"span"> & Overrides) {
  const sx = stylex.props(styles.ellipsis, xstyle)
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      "aria-hidden": "true",
      "data-slot": "pagination-ellipsis",
      ...sx,
      ...props,
      className: clsx("arene-icons", sx.className, className),
      style: { ...sx.style, ...style },
      children: (
        <>
          <DotsThreeIcon aria-hidden="true" />
        </>
      ),
    },
  })
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  paginationStyles,
  type PaginationDirectionProps,
  type PaginationLinkProps,
  type PaginationProps,
}
