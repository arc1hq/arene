"use client"

import { useState, type CSSProperties, type ReactNode } from "react"
import { useRender } from "@base-ui/react/use-render"
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"
import { FileIcon } from "@phosphor-icons/react/dist/csr/File"
import { FolderIcon } from "@phosphor-icons/react/dist/csr/Folder"
import { FolderOpenIcon } from "@phosphor-icons/react/dist/csr/FolderOpen"

import { collapsibleStyles } from "@ui/base/collapsible"
import { stateStyles } from "@ui/lib/state-styles"
import { states } from "@ui/theme/states"
import {
  color,
  duration,
  ease,
  font,
  leading,
  radius,
  shadow,
  space,
  text,
} from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  row: {
    display: "flex",
    width: "100%",
    alignItems: "center",
    gap: space.s2,
    borderRadius: `calc(${radius.lg} - ${space.s1})`,
    paddingInline: space.s2,
    paddingBlock: space.s1_5,
    textAlign: "start",
    fontFamily: font.mono,
    fontSize: text.code,
    lineHeight: leading.code,
    transitionProperty: "color, background-color, border-color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
    "--arene-icon-size": space.s4,
  },
  hoverable: {
    backgroundColor: { default: null, ":hover": color.itemHighlightBg },
  },
  root: {
    borderRadius: radius.xl,
    padding: space.s1,
    backgroundColor: color.tray,
  },
  list: {
    margin: 0,
    padding: 0,
    listStyleType: "none",
  },
  panel: {
    borderRadius: radius.lg,
    padding: space.s1,
    backgroundColor: color.card,
    boxShadow: shadow.raised,
  },
  trigger: { "--arene-collapsible-open": 0 },
  triggerOpen: { "--arene-collapsible-open": 1 },
  muted: { color: color.mutedForeground },
  truncate: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  chevron: {
    color: color.mutedForeground,
    marginInlineEnd: `calc(-1 * ${space.s1})`,
    width: space.s3_5,
    height: space.s3_5,
  },
  children: {
    marginInlineStart: space.s3_5,
    display: "flex",
    flexDirection: "column",
    borderInlineStartWidth: 1,
    borderInlineStartStyle: "solid",
    paddingInlineStart: space.s2,
  },
})

type FilesProps = useRender.ComponentProps<"div"> & { xstyle?: StyleXStyles }

function Files({ render, ref, style, xstyle, className, children, ...props }: FilesProps) {
  const sx = stylex.props(styles.root, xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "files",
      ...sx,
      ...props,
      className: clsx("not-typeset", sx.className, className),
      style: { ...sx.style, ...style },
      children: (
        <ul data-slot="files-panel" {...stylex.props(styles.list, styles.panel)}>
          {children}
        </ul>
      ),
    },
  })
}

type FileProps = Omit<useRender.ComponentProps<"li">, "children"> & {
  name: string
  icon?: ReactNode
  xstyle?: StyleXStyles
}

function File({
  render,
  ref,
  style,
  name,
  icon = <FileIcon aria-hidden="true" />,
  xstyle,
  className,
  ...props
}: FileProps) {
  const sx = stylex.props(styles.row, styles.hoverable, xstyle)
  return useRender({
    defaultTagName: "li",
    render,
    ref,
    props: {
      "data-slot": "file",
      ...sx,
      ...props,
      className: clsx("arene-icons", sx.className, className),
      style: { ...sx.style, ...style },
      children: (
        <>
          <span {...stylex.props(styles.muted)}>{icon}</span>
          <span {...stylex.props(styles.truncate)}>{name}</span>
        </>
      ),
    },
  })
}

type FolderProps = Omit<
  CollapsiblePrimitive.Root.Props,
  "open" | "onOpenChange" | "className" | "style" | "render"
> & {
  name: string
  disabled?: boolean
  xstyle?: StyleXStyles
  className?: string
  style?: CSSProperties
}

function Folder({
  name,
  defaultOpen = false,
  disabled,
  xstyle,
  className,
  style,
  children,
  ...props
}: FolderProps) {
  const [open, setOpen] = useState(defaultOpen)

  const label = name.endsWith("/") ? name.slice(0, -1) : name

  const sx = stylex.props(xstyle)

  return (
    <CollapsiblePrimitive.Root
      data-slot="files-folder"
      render={<li />}
      open={open}
      onOpenChange={setOpen}
      disabled={disabled}
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    >
      <CollapsiblePrimitive.Trigger
        {...stateStyles(
          (state) => [
            styles.row,
            styles.hoverable,
            styles.trigger,
            state.open && styles.triggerOpen,
            states.rowFocusRing,
            state.disabled && states.disabledFocusable,
          ],
          { hook: "arene-icons" },
        )}
      >
        <CaretRightIcon
          aria-hidden="true"
          {...stylex.props(styles.chevron, collapsibleStyles.chevronInline)}
        />
        <span {...stylex.props(styles.muted)}>
          {open ? <FolderOpenIcon aria-hidden="true" /> : <FolderIcon aria-hidden="true" />}
        </span>
        <span {...stylex.props(styles.truncate)}>{label}</span>
      </CollapsiblePrimitive.Trigger>

      <CollapsiblePrimitive.Panel data-slot="files-folder-panel">
        <ul {...stylex.props(styles.list, styles.children)}>{children}</ul>
      </CollapsiblePrimitive.Panel>
    </CollapsiblePrimitive.Root>
  )
}

export { File, Files, Folder, type FileProps, type FilesProps, type FolderProps }
