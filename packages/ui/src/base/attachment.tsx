"use client"

import type { ChangeEvent, ComponentProps, DragEvent } from "react"
import { createContext, isValidElement, use, useId, useLayoutEffect, useRef, useState } from "react"
import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { Button } from "@ui/base/button"
import { shimmerStyles } from "@ui/lib/shimmer"
import { states } from "@ui/theme/states"
import { color, duration, ease, layer, leading, radius, space, text } from "@ui/theme/tokens.stylex"

type AttachmentState = keyof typeof stateVariants

type AttachmentSize = keyof typeof sizes

type AttachmentOrientation = keyof typeof orientations

type AttachmentMediaVariant = "icon" | "image"

type AttachmentLabels = {
  uploading: string
  processing: string
  error: string
}

const defaultAttachmentLabels: AttachmentLabels = {
  uploading: "Uploading",
  processing: "Processing",
  error: "Upload failed",
}

type AttachmentDropzoneLabels = {
  prompt: string
  rejectedType: string
  rejectedSize: string
  rejectedCount: string
}

const defaultAttachmentDropzoneLabels: AttachmentDropzoneLabels = {
  prompt: "Drop files here, or click to browse",
  rejectedType: "That file type isn't accepted.",
  rejectedSize: "That file is too large.",
  rejectedCount: "Only one file can be added.",
}

type AttachmentFileRejection = {
  file: File
  reason: "type" | "size" | "count"
}

const AttachmentContext = createContext<{
  state: AttachmentState
  orientation: AttachmentOrientation
  defaultTitleId?: string
  titleId?: string
  statusId?: string
}>({ state: "done", orientation: "horizontal" })

const AttachmentGroupContext = createContext(false)

const focusable = 'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'

const inProgress = (state: AttachmentState) => state === "uploading" || state === "processing"

const styles = stylex.create({
  root: {
    position: "relative",
    isolation: "isolate",
    display: "flex",
    flexShrink: 0,
    minWidth: 0,
    maxWidth: "100%",
    "--arene-attachment-inset": space.s2,
    "--arene-attachment-gap": space.s2,
    "--arene-attachment-radius": radius.xl,
    "--arene-attachment-media-size": space.s10,
    "--arene-attachment-icon-size": space.s4,
    gap: "var(--arene-attachment-gap)",
    padding: "var(--arene-attachment-inset)",
    borderRadius: "var(--arene-attachment-radius)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color.border,
    backgroundColor: color.surfaceContainer,
    color: color.foreground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    scrollSnapAlign: "start",
    transitionProperty: "border-color, background-color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  media: {
    display: "flex",
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    width: "var(--arene-attachment-media-size)",
    aspectRatio: "1 / 1",
    overflow: "hidden",
    borderRadius: "calc(var(--arene-attachment-radius) - var(--arene-attachment-inset))",
    backgroundColor: color.muted,
    color: color.foreground,
    "--arene-icon-size": "var(--arene-attachment-icon-size)",
    transitionProperty: "opacity, background-color, color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  mediaVertical: {
    width: "100%",
    minWidth: "calc(6rem - 2 * var(--arene-attachment-inset))",
    "--arene-icon-size": space.s6,
  },
  mediaError: {
    backgroundColor: color.destructiveBg,
    color: color.destructive,
  },
  mediaDimmed: { opacity: 0.6 },
  content: {
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: "0%",
    rowGap: space.s0_5,
    minWidth: 0,
    maxWidth: "100%",
    paddingInline: space.s0_5,
  },
  contentVertical: {
    flexGrow: 0,
    flexBasis: "auto",
    width: "calc(7.5rem - 2 * var(--arene-attachment-inset))",
    paddingInline: space.s1,
  },
  title: {
    display: "block",
    minWidth: 0,
    maxWidth: "100%",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontWeight: 500,
  },
  description: {
    display: "block",
    minWidth: 0,
    maxWidth: "100%",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    color: color.mutedForeground,
    fontSize: text.xs,
    lineHeight: leading.xs,
  },
  descriptionError: { color: color.destructiveInk },
  actions: {
    position: "relative",
    zIndex: layer.raised,
    display: "flex",
    flexShrink: 0,
    alignItems: "center",
    gap: space.s1,
  },
  actionsVertical: {
    position: "absolute",
    insetBlockStart: `calc(var(--arene-attachment-inset) + ${space.s1})`,
    insetInlineEnd: `calc(var(--arene-attachment-inset) + ${space.s1})`,
  },
  trigger: {
    position: "absolute",
    inset: -1,
    borderRadius: "inherit",
    backgroundColor: { default: null, ":hover": color.itemHighlightBg },
    transitionProperty: "background-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },

  group: {
    display: "flex",
    minWidth: 0,
    gap: space.s3,
    padding: space.s1,
    overflowX: "auto",
    overscrollBehaviorX: "contain",
    scrollSnapType: "x mandatory",
    scrollPaddingInlineStart: space.s1,
    scrollPaddingInlineEnd: space.s1,
    borderRadius: radius.lg,
    boxShadow: { default: null, ":focus-visible": `inset 0 0 0 2px ${color.ring}` },
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    outlineOffset: -2,
    outlineColor: color.transparent,
  },

  dropzone: {
    position: "relative",
    isolation: "isolate",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: space.s1,
    minWidth: 0,
    padding: space.s6,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: color.border,
    backgroundColor: color.surfaceContainer,
    color: color.mutedForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    textAlign: "center",
    transitionProperty: "border-color, background-color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
    "--arene-icon-size": space.s6,
  },
  dropzoneDragging: {
    borderStyle: "solid",
    borderColor: color.ring,
    backgroundImage: `linear-gradient(${color.itemHighlightBg}, ${color.itemHighlightBg})`,
  },
  dropzoneContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: space.s1,
    minWidth: 0,
  },
  dropzoneButtonDisabled: { pointerEvents: "none" },
  dropzonePrompt: { color: color.foreground, fontWeight: 500 },
  dropzoneStatus: {
    color: color.destructiveInk,
    fontSize: text.xs,
    lineHeight: leading.xs,
  },
})

const stateVariants = stylex.create({
  idle: { borderStyle: "dashed" },
  uploading: {},
  processing: {},
  error: {
    borderColor: color.destructiveBorder,
    backgroundImage: `linear-gradient(${color.destructiveBg}, ${color.destructiveBg})`,
  },
  done: {},
})

const orientations = stylex.create({
  horizontal: {
    flexWrap: "wrap",
    alignItems: "center",
    width: "fit-content",
    minWidth: "10rem",
  },
  vertical: {
    flexDirection: "column",
    width: "min-content",
  },
})

const sizes = stylex.create({
  default: {},
  sm: {
    "--arene-attachment-inset": space.s1_5,
    "--arene-attachment-gap": space.s2_5,
    "--arene-attachment-media-size": space.s8,
    fontSize: text.xs,
    lineHeight: leading.xs,
  },
  xs: {
    "--arene-attachment-inset": space.s1,
    "--arene-attachment-gap": space.s1_5,
    "--arene-attachment-radius": radius.lg,
    "--arene-attachment-media-size": space.s7,
    "--arene-attachment-icon-size": space.s3_5,
    fontSize: text.xs,
    lineHeight: leading.xs,
  },
})

const attachmentStyles = {
  base: styles.root,
  orientations,
  sizes,
  states: stateVariants,
  media: styles.media,
  mediaVertical: styles.mediaVertical,
  mediaError: styles.mediaError,
  mediaDimmed: styles.mediaDimmed,
  content: styles.content,
  contentVertical: styles.contentVertical,
  title: styles.title,
  description: styles.description,
  descriptionError: styles.descriptionError,
  actions: styles.actions,
  actionsVertical: styles.actionsVertical,
  trigger: [styles.trigger, states.rowFocusRing],
  group: styles.group,
  dropzone: styles.dropzone,
  dropzoneDragging: styles.dropzoneDragging,
}

type Overrides = { xstyle?: StyleXStyles; className?: string }

type AttachmentProps = useRender.ComponentProps<"div", { state: AttachmentState }> &
  Overrides & {
    state?: AttachmentState
    size?: AttachmentSize
    orientation?: AttachmentOrientation
    labels?: Partial<AttachmentLabels>
  }

function Attachment({
  render,
  ref,
  style,
  state = "done",
  size = "default",
  orientation = "horizontal",
  labels,
  xstyle,
  className,
  children,
  ...props
}: AttachmentProps) {
  const inGroup = use(AttachmentGroupContext)
  const rootRef = useRef<HTMLDivElement>(null)
  const defaultTitleId = useId()
  const statusId = useId()
  const [titleId, setTitleId] = useState<string | undefined>(defaultTitleId)
  const merged = { ...defaultAttachmentLabels, ...labels }
  const status = state === "idle" || state === "done" ? "" : merged[state]
  const sx = stylex.props(
    styles.root,
    orientations[orientation],
    sizes[size],
    stateVariants[state],
    xstyle,
  )

  useLayoutEffect(() => {
    const title = rootRef.current?.querySelector('[data-slot="attachment-title"]')
    setTitleId(title?.id || undefined)
  }, [children])

  const element = useRender({
    defaultTagName: "div",
    render,
    ref: [ref ?? null, rootRef],
    state: { state },
    props: {
      role: inGroup ? "listitem" : undefined,
      "aria-busy": inProgress(state) || undefined,
      "data-slot": "attachment",
      "data-size": size,
      "data-orientation": orientation,
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
      children: (
        <>
          {children}
          <output id={statusId} {...stylex.props(states.srOnly)}>
            {status}
          </output>
        </>
      ),
    },
  })

  return (
    <AttachmentContext
      value={{
        state,
        orientation,
        defaultTitleId,
        titleId,
        statusId: status ? statusId : undefined,
      }}
    >
      {element}
    </AttachmentContext>
  )
}

type DivProps = useRender.ComponentProps<"div"> & Overrides

type SpanProps = useRender.ComponentProps<"span"> & Overrides

function AttachmentMedia({
  render,
  ref,
  style,
  variant = "icon",
  xstyle,
  className,
  ...props
}: DivProps & { variant?: AttachmentMediaVariant }) {
  const { state, orientation } = use(AttachmentContext)
  const sx = stylex.props(
    styles.media,
    orientation === "vertical" && styles.mediaVertical,
    state === "error" && styles.mediaError,
    variant === "image" && (inProgress(state) || state === "error") && styles.mediaDimmed,
    xstyle,
  )

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "attachment-media",
      "data-variant": variant,
      ...sx,
      ...props,
      className: clsx("arene-icons", sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function AttachmentContent({ render, ref, style, xstyle, className, ...props }: DivProps) {
  const { orientation } = use(AttachmentContext)
  const sx = stylex.props(
    styles.content,
    orientation === "vertical" && styles.contentVertical,
    xstyle,
  )

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "attachment-content",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function AttachmentTitle({ render, ref, style, xstyle, className, ...props }: SpanProps) {
  const { state, defaultTitleId } = use(AttachmentContext)
  const sx = stylex.props(styles.title, inProgress(state) && shimmerStyles.base, xstyle)

  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      id: defaultTitleId,
      "data-slot": "attachment-title",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function AttachmentDescription({ render, ref, style, xstyle, className, ...props }: SpanProps) {
  const { state } = use(AttachmentContext)
  const sx = stylex.props(styles.description, state === "error" && styles.descriptionError, xstyle)

  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      "data-slot": "attachment-description",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function AttachmentActions({ render, ref, style, xstyle, className, ...props }: DivProps) {
  const { orientation } = use(AttachmentContext)
  const sx = stylex.props(
    styles.actions,
    orientation === "vertical" && styles.actionsVertical,
    xstyle,
  )

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "attachment-actions",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type AttachmentActionProps = ComponentProps<typeof Button>

function AttachmentAction({ variant, size = "icon-xs", ...props }: AttachmentActionProps) {
  const { orientation } = use(AttachmentContext)

  return (
    <Button
      data-slot="attachment-action"
      variant={variant ?? (orientation === "vertical" ? "outline" : "ghost")}
      size={size}
      {...props}
    />
  )
}

type AttachmentTriggerProps = useRender.ComponentProps<"button"> & Overrides

function AttachmentTrigger({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: AttachmentTriggerProps) {
  const { titleId, statusId } = use(AttachmentContext)
  const named =
    props["aria-label"] != null ||
    (isValidElement<{ "aria-label"?: string }>(render) && render.props["aria-label"] != null)
  const sx = stylex.props(styles.trigger, states.rowFocusRing, xstyle)

  return useRender({
    defaultTagName: "button",
    render,
    ref,
    props: {
      ...(render ? null : { type: "button" as const }),
      "aria-labelledby": named ? undefined : titleId,
      "aria-describedby": statusId,
      "data-slot": "attachment-trigger",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type AttachmentGroupProps = DivProps

function AttachmentGroup({
  render,
  ref,
  style,
  xstyle,
  className,
  children,
  ...props
}: AttachmentGroupProps) {
  const groupRef = useRef<HTMLDivElement>(null)
  const [reachable, setReachable] = useState(true)
  const sx = stylex.props(styles.group, xstyle)

  useLayoutEffect(() => {
    setReachable(groupRef.current?.querySelector(focusable) != null)
  }, [children])

  const element = useRender({
    defaultTagName: "div",
    render,
    ref: [ref ?? null, groupRef],
    props: {
      role: "list",
      tabIndex: reachable ? undefined : 0,
      "data-slot": "attachment-group",
      ...sx,
      ...props,
      className: clsx("scroll-fade-x no-scrollbar", sx.className, className),
      style: { ...sx.style, ...style },
      children,
    },
  })

  return <AttachmentGroupContext value={true}>{element}</AttachmentGroupContext>
}

type AttachmentDropzoneProps = useRender.ComponentProps<
  "div",
  { dragging: boolean; disabled: boolean }
> &
  Overrides & {
    accept?: string
    multiple?: boolean
    maxSize?: number
    disabled?: boolean
    onFiles?: (files: File[], rejected: AttachmentFileRejection[]) => void
    labels?: Partial<AttachmentDropzoneLabels>
  }

function accepts(file: File, accept: string | undefined) {
  if (!accept) return true
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return accept
    .split(",")
    .map((token) => token.trim().toLowerCase())
    .filter(Boolean)
    .some((token) => {
      if (token.startsWith(".")) return name.endsWith(token)
      if (token.endsWith("/*")) return type.startsWith(token.slice(0, -1))
      return type === token
    })
}

function AttachmentDropzone({
  render,
  ref,
  style,
  accept,
  multiple = false,
  maxSize,
  disabled = false,
  onFiles,
  labels,
  onDragEnter,
  onDragOver,
  onDragLeave,
  onDrop,
  xstyle,
  className,
  children,
  ...props
}: AttachmentDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const contentId = useId()
  const statusId = useId()
  const [dragging, setDragging] = useState(false)
  const [status, setStatus] = useState("")
  const merged = { ...defaultAttachmentDropzoneLabels, ...labels }
  const sx = stylex.props(
    styles.dropzone,
    dragging && styles.dropzoneDragging,
    disabled && states.disabledFocusable,
    xstyle,
  )

  const take = (list: FileList | null) => {
    const files: File[] = []
    const rejected: AttachmentFileRejection[] = []
    for (const file of Array.from(list ?? [])) {
      if (!accepts(file, accept)) rejected.push({ file, reason: "type" })
      else if (maxSize != null && file.size > maxSize) rejected.push({ file, reason: "size" })
      else if (!multiple && files.length > 0) rejected.push({ file, reason: "count" })
      else files.push(file)
    }
    const reasons = [...new Set(rejected.map((rejection) => rejection.reason))]
    setStatus(
      reasons
        .map((reason) =>
          reason === "type"
            ? merged.rejectedType
            : reason === "size"
              ? merged.rejectedSize
              : merged.rejectedCount,
        )
        .join(" "),
    )
    if (files.length > 0 || rejected.length > 0) onFiles?.(files, rejected)
  }

  const over = (event: DragEvent<HTMLDivElement>) => {
    if (!event.dataTransfer.types.includes("Files")) return
    event.preventDefault()
    event.dataTransfer.dropEffect = disabled ? "none" : "copy"
    if (!disabled) setDragging(true)
  }

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    state: { dragging, disabled },
    props: {
      "data-slot": "attachment-dropzone",
      ...sx,
      ...props,
      onDragEnter: (event: DragEvent<HTMLDivElement>) => {
        onDragEnter?.(event)
        over(event)
      },
      onDragOver: (event: DragEvent<HTMLDivElement>) => {
        onDragOver?.(event)
        over(event)
      },
      onDragLeave: (event: DragEvent<HTMLDivElement>) => {
        onDragLeave?.(event)
        if (event.currentTarget.contains(event.relatedTarget as Node | null)) return
        setDragging(false)
      },
      onDrop: (event: DragEvent<HTMLDivElement>) => {
        onDrop?.(event)
        if (!event.dataTransfer.types.includes("Files")) return
        event.preventDefault()
        setDragging(false)
        if (!disabled) take(event.dataTransfer.files)
      },
      className: clsx("arene-icons", sx.className, className),
      style: { ...sx.style, ...style },
      children: (
        <>
          <div id={contentId} aria-hidden="true" {...stylex.props(styles.dropzoneContent)}>
            {children ?? <span {...stylex.props(styles.dropzonePrompt)}>{merged.prompt}</span>}
          </div>
          <output id={statusId} {...stylex.props(styles.dropzoneStatus)}>
            {status}
          </output>
          <button
            type="button"
            disabled={disabled}
            aria-labelledby={contentId}
            aria-describedby={status ? statusId : undefined}
            onClick={() => inputRef.current?.click()}
            {...stylex.props(
              styles.trigger,
              states.rowFocusRing,
              disabled && styles.dropzoneButtonDisabled,
            )}
          />
          <input
            ref={inputRef}
            type="file"
            hidden
            tabIndex={-1}
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            onChange={(event: ChangeEvent<HTMLInputElement>) => {
              take(event.currentTarget.files)
              event.currentTarget.value = ""
            }}
          />
        </>
      ),
    },
  })
}

export {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentDropzone,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
  attachmentStyles,
  defaultAttachmentDropzoneLabels,
  defaultAttachmentLabels,
  type AttachmentActionProps,
  type AttachmentDropzoneLabels,
  type AttachmentDropzoneProps,
  type AttachmentFileRejection,
  type AttachmentGroupProps,
  type AttachmentLabels,
  type AttachmentMediaVariant,
  type AttachmentOrientation,
  type AttachmentProps,
  type AttachmentSize,
  type AttachmentState,
  type AttachmentTriggerProps,
}
