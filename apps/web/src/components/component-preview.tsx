import type { ComponentType, ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { states } from "@ui/theme/states"
import { FoldableCode } from "@/components/foldable-code"
import { previewAlignments, previewStyles } from "@/components/preview-styles"

export function ComponentPreview({
  component: Component,
  align = "center",
  block = false,
  tall = false,
  collapsed = true,
  hideCode = false,
  style,
  stageStyle,
  children,
}: {
  name: string
  component?: ComponentType
  align?: keyof typeof previewAlignments
  block?: boolean
  tall?: boolean
  collapsed?: boolean
  hideCode?: boolean
  style?: StyleXStyles
  stageStyle?: StyleXStyles
  children?: ReactNode
}) {
  if (!Component) return null

  const showCode = !hideCode && Boolean(children)
  const cardSx = stylex.props(states.tray, states.trayStack, previewStyles.card, style)

  return (
    <div {...cardSx} className={clsx("not-typeset", cardSx.className)}>
      <div
        {...stylex.props(
          states.trayPanel,
          previewStyles.stage,
          previewAlignments[align],
          tall && previewStyles.tall,
          block && previewStyles.block,
          stageStyle,
        )}
        data-align={align}
      >
        <Component />
      </div>

      {showCode && <FoldableCode collapsed={collapsed}>{children}</FoldableCode>}
    </div>
  )
}
