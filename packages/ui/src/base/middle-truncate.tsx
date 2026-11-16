"use client"

import { useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react"
import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

const styles = stylex.create({
  root: {
    position: "relative",
    display: "inline-grid",
    gridTemplateColumns: "minmax(0.1px, 1fr)",
    width: "fit-content",
    minWidth: 0,
    maxWidth: "100%",
    overflowX: "clip",
    direction: "ltr",
    textDecoration: "inherit",
    whiteSpace: "pre",
    "::before": {
      content: "attr(data-head)",
      minWidth: 0,
      overflow: "hidden",
      visibility: "hidden",
    },
  },
  split: {
    gridTemplateColumns: "minmax(2em, 1fr) minmax(0.1px, auto)",
    "::after": {
      content: "attr(data-tail)",
      minWidth: 0,
      overflow: "hidden",
      visibility: "hidden",
    },
  },
  head: {
    position: "absolute",
    inset: 0,
    gridColumnStart: "1",
    gridColumnEnd: "2",
    overflowX: "clip",
    textDecoration: "inherit",
    textOverflow: "ellipsis",
  },
  tail: {
    position: "absolute",
    inset: 0,
    gridColumnStart: "2",
    gridColumnEnd: "3",
    overflowX: "clip",
    direction: "rtl",
    textDecoration: "inherit",
    textOverflow: "ellipsis",
    visibility: "hidden",
  },
  tailText: {
    direction: "ltr",
    unicodeBidi: "isolate",
    visibility: "visible",
    "::after": {
      content: '"\\200E"',
    },
  },
})

const MIN_HEAD = 8

const printableAscii = /^[\x20-\x7e]*$/

let segmenter: Intl.Segmenter | undefined

function graphemeOffsets(text: string) {
  if (typeof Intl.Segmenter === "function") {
    segmenter ??= new Intl.Segmenter(undefined, { granularity: "grapheme" })
    return Array.from(segmenter.segment(text), (segment) => segment.index)
  }
  const offsets: number[] = []
  let offset = 0
  for (const character of text) {
    offsets.push(offset)
    offset += character.length
  }
  return offsets
}

function tailOffset(text: string, end: number) {
  const tailLength = Math.max(0, Math.trunc(end))
  if (printableAscii.test(text)) {
    return Math.min(text.length, Math.max(MIN_HEAD, text.length - tailLength))
  }
  const offsets = graphemeOffsets(text)
  return offsets[Math.max(MIN_HEAD, offsets.length - tailLength)] ?? text.length
}

function isClipped(root: Element) {
  for (const part of root.children) {
    if (part.scrollWidth > part.clientWidth) return true
  }
  return false
}

type MiddleTruncateProps = Omit<useRender.ComponentProps<"span">, "children"> & {
  children: string
  end?: number
  xstyle?: StyleXStyles
  style?: CSSProperties
}

function MiddleTruncate({
  children,
  end = 8,
  render,
  ref,
  xstyle,
  className,
  style,
  onPointerEnter,
  onMouseDown,
  ...props
}: MiddleTruncateProps) {
  const [clipped, setClipped] = useState(false)
  const offset = tailOffset(children, end)
  const head = children.slice(0, offset)
  const tail = children.slice(offset)
  const split = tail !== ""
  const sx = stylex.props(styles.root, split && styles.split, xstyle)

  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      "data-slot": "middle-truncate",
      "data-head": head,
      "data-tail": split ? tail : undefined,
      title: clipped ? children : undefined,
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
      onPointerEnter: (event: PointerEvent<HTMLSpanElement>) => {
        onPointerEnter?.(event)
        setClipped(isClipped(event.currentTarget))
      },
      onMouseDown: (event: MouseEvent<HTMLSpanElement>) => {
        onMouseDown?.(event)
        if (event.detail < 3 || event.defaultPrevented) return
        event.preventDefault()
        window.getSelection()?.selectAllChildren(event.currentTarget)
      },
      children: (
        <>
          <span {...stylex.props(styles.head)}>{head}</span>
          {split && (
            <span {...stylex.props(styles.tail)}>
              <span {...stylex.props(styles.tailText)}>{tail}</span>
            </span>
          )}
        </>
      ),
    },
  })
}

export { MiddleTruncate, type MiddleTruncateProps }
