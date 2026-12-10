"use client"

import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"
import { DotsThreeIcon } from "@phosphor-icons/react/dist/csr/DotsThree"

import { states } from "@ui/theme/states"
import { color, duration, ease, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  list: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: space.s1_5,
    rowGap: space.s1_5,
    listStyleType: "none",
    overflowWrap: "break-word",
    color: color.mutedForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
  item: { display: "inline-flex", alignItems: "center", gap: space.s1 },
  link: {
    marginInline: `calc(-1 * ${space.s0_5})`,
    paddingInline: space.s0_5,
    borderRadius: radius.sm,
    color: { default: null, ":hover": color.foreground },
    transitionProperty: "color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  page: { color: color.foreground, fontWeight: 400 },
  separator: {
    display: "inline-flex",
    alignItems: "center",
    "--arene-icon-size": space.s3_5,
  },
  ellipsis: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: space.s5,
    height: space.s5,
    "--arene-icon-size": space.s4,
  },
})

const breadcrumbStyles = {
  list: styles.list,
  item: styles.item,
  link: [styles.link, states.rowFocusRing],
  page: styles.page,
  separator: styles.separator,
  ellipsis: styles.ellipsis,
}

type Overrides = { xstyle?: StyleXStyles; className?: string }

type BreadcrumbProps = useRender.ComponentProps<"nav"> & Overrides

function Breadcrumb({ render, ref, style, xstyle, className, ...props }: BreadcrumbProps) {
  const sx = stylex.props(xstyle)
  return useRender({
    defaultTagName: "nav",
    render,
    ref,
    props: {
      "aria-label": "breadcrumb",
      "data-slot": "breadcrumb",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function BreadcrumbList({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"ol"> & Overrides) {
  const sx = stylex.props(styles.list, xstyle)
  return useRender({
    defaultTagName: "ol",
    render,
    ref,
    props: {
      "data-slot": "breadcrumb-list",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function BreadcrumbItem({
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
      "data-slot": "breadcrumb-item",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type BreadcrumbLinkProps = useRender.ComponentProps<"a"> & Overrides

function BreadcrumbLink({ xstyle, className, style, render, ...props }: BreadcrumbLinkProps) {
  const sx = stylex.props(styles.link, states.rowFocusRing, xstyle)
  return useRender({
    defaultTagName: "a",
    render,
    props: {
      "data-slot": "breadcrumb-link",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function BreadcrumbPage({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"span"> & Overrides) {
  const sx = stylex.props(styles.page, xstyle)
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      "data-slot": "breadcrumb-page",
      role: "link",
      "aria-disabled": "true",
      "aria-current": "page",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function BreadcrumbSeparator({
  render,
  ref,
  style,
  children,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"li"> & Overrides) {
  const sx = stylex.props(styles.separator, xstyle)
  return useRender({
    defaultTagName: "li",
    render,
    ref,
    props: {
      "data-slot": "breadcrumb-separator",
      role: "presentation",
      "aria-hidden": "true",
      ...sx,
      ...props,
      className: clsx("arene-icons", sx.className, className),
      style: { ...sx.style, ...style },
      children: <>{children ?? <CaretRightIcon aria-hidden="true" />}</>,
    },
  })
}

function BreadcrumbEllipsis({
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
      "data-slot": "breadcrumb-ellipsis",
      role: "presentation",
      "aria-hidden": "true",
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
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  breadcrumbStyles,
  type BreadcrumbLinkProps,
  type BreadcrumbProps,
}
