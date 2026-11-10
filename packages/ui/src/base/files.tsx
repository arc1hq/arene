"use client"

import { useState, type ReactNode } from "react"
import { useRender } from "@base-ui/react/use-render"
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"
import { FileIcon } from "@phosphor-icons/react/dist/csr/File"
import { FolderIcon } from "@phosphor-icons/react/dist/csr/Folder"
import { FolderOpenIcon } from "@phosphor-icons/react/dist/csr/FolderOpen"

import { states } from "@ui/theme/states"
import {
  color,
  duration,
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
    textAlign: "left",
    fontFamily: font.mono,
    fontSize: text.code,
    lineHeight: leading.code,
    transitionProperty: "color, background-color, border-color",
    transitionDuration: duration.color,
    "--carbon-icon-size": space.s4,
  },
  hoverable: {
    backgroundColor: { default: null, ":hover": color.itemHighlightBg },
  },
  root: {
    marginBlock: space.s6,
    borderRadius: radius.xl,
    padding: space.s1,
    backgroundColor: color.tray,
  },
  panel: {
    borderRadius: radius.lg,
    padding: space.s1,
    backgroundColor: color.card,
    boxShadow: shadow.raised,
  },
  trigger: {
    cursor: { default: "pointer", ":disabled": "default" },
    opacity: { default: 1, ":disabled": 0.5 },
  },
  muted: { color: color.mutedForeground },
  truncate: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  chevron: {
    color: color.mutedForeground,
    marginInlineEnd: "-0.25rem",
    width: space.s3_5,
    height: space.s3_5,
    transitionProperty: "transform",
    transitionDuration: {
      default: duration.move,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
  },
  chevronOpen: { transform: "rotate(90deg)" },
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
        <div data-slot="files-panel" {...stylex.props(styles.panel)}>
          {children}
        </div>
      ),
    },
  })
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
}: Omit<FilesProps, "children"> & { name: string; icon?: ReactNode }) {
  const sx = stylex.props(styles.row, styles.hoverable, xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "file",
      ...sx,
      ...props,
      className: clsx("carbon-icons", sx.className, className),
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

function Folder({
  name,
  defaultOpen = false,
  disabled,
  xstyle,
  className,
  children,
  ...props
}: Omit<CollapsiblePrimitive.Root.Props, "open" | "onOpenChange" | "className"> & {
  name: string
  disabled?: boolean
  xstyle?: StyleXStyles
  className?: string
}) {
  const [open, setOpen] = useState(defaultOpen)

  const label = name.endsWith("/") ? name.slice(0, -1) : name

  const sx = stylex.props(xstyle)
  const triggerSx = stylex.props(styles.row, styles.hoverable, styles.trigger, states.rowFocusRing)

  return (
    <CollapsiblePrimitive.Root
      data-slot="files-folder"
      open={open}
      onOpenChange={setOpen}
      disabled={disabled}
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
    >
      <CollapsiblePrimitive.Trigger
        {...triggerSx}
        className={clsx("carbon-icons", triggerSx.className)}
      >
        <CaretRightIcon
          aria-hidden="true"
          {...stylex.props(styles.chevron, open && styles.chevronOpen)}
        />
        <span {...stylex.props(styles.muted)}>
          {open ? <FolderOpenIcon aria-hidden="true" /> : <FolderIcon aria-hidden="true" />}
        </span>
        <span {...stylex.props(styles.truncate)}>{label}</span>
      </CollapsiblePrimitive.Trigger>

      <CollapsiblePrimitive.Panel data-slot="files-folder-panel">
        <div {...stylex.props(styles.children)}>{children}</div>
      </CollapsiblePrimitive.Panel>
    </CollapsiblePrimitive.Root>
  )
}

export { File, Files, Folder }
