"use client"

import { isValidElement, type ComponentProps, type CSSProperties, type ReactElement } from "react"
import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import Zoom, { type UncontrolledProps } from "react-medium-image-zoom"

import { space } from "@ui/theme/tokens.stylex"

const zoomMargin = Number.parseFloat(space.s5) * 16

type ImageZoomLabels = { zoom: string; unzoom: string }

const defaultImageZoomLabels: ImageZoomLabels = {
  zoom: "Expand image",
  unzoom: "Minimize image",
}

type ImageZoomProps = Omit<useRender.ComponentProps<"img">, "alt"> & {
  alt: string
  xstyle?: StyleXStyles
  className?: string
  style?: CSSProperties
  zoomInProps?: ComponentProps<"img">
  rmiz?: UncontrolledProps
  labels?: Partial<ImageZoomLabels>
}

function ImageZoom({
  render,
  ref,
  zoomInProps,
  rmiz,
  labels,
  xstyle,
  className,
  style,
  children,
  ...props
}: ImageZoomProps) {
  const child = isValidElement<Record<string, unknown>>(children)
    ? (children as ReactElement<Record<string, unknown>>)
    : undefined
  const labelText = { ...defaultImageZoomLabels, ...labels }
  const sx = stylex.props(xstyle)
  const image = useRender({
    defaultTagName: "img",
    render: render ?? child,
    ref,
    enabled: children == null || child != null,
    props: {
      "data-slot": "image-zoom",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
  return (
    <Zoom
      zoomMargin={zoomMargin}
      wrapElement="span"
      a11yNameButtonZoom={labelText.zoom}
      a11yNameButtonUnzoom={labelText.unzoom}
      {...rmiz}
      zoomImg={{ src: props.src, ...zoomInProps }}
    >
      {image ?? children}
    </Zoom>
  )
}

export { defaultImageZoomLabels, ImageZoom, type ImageZoomLabels, type ImageZoomProps }
