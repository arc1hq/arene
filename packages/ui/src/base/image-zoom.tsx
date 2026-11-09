"use client"

import type { ComponentProps } from "react"
import { useRender } from "@base-ui/react/use-render"
import Zoom, { type UncontrolledProps } from "react-medium-image-zoom"

type ImageZoomProps = useRender.ComponentProps<"img"> & {
  zoomInProps?: ComponentProps<"img">
  rmiz?: UncontrolledProps
}

function ImageZoom({
  render,
  ref,
  alt = "",
  zoomInProps,
  rmiz,
  children,
  ...props
}: ImageZoomProps) {
  const image = useRender({
    defaultTagName: "img",
    render,
    ref,
    enabled: children == null,
    props: { "data-slot": "image-zoom", alt, ...props },
  })
  return (
    <Zoom zoomMargin={20} wrapElement="span" {...rmiz} zoomImg={{ src: props.src, ...zoomInProps }}>
      {children ?? image}
    </Zoom>
  )
}

export { ImageZoom }
