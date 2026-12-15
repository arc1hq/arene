export type Click = Pick<MouseEvent, "detail" | "target" | "clientX" | "clientY">

export function pointOf(event: Click) {
  if (event.detail === 0 && event.target instanceof Element) {
    const { left, top, width, height } = event.target.getBoundingClientRect()
    return { x: left + width / 2, y: top + height / 2 }
  }
  return { x: event.clientX, y: event.clientY }
}
