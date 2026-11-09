import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { HStack } from "@ui/base/stack"
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui/base/tooltip"

const styles = stylex.create({
  trigger: { textTransform: "capitalize" },
})

const sides = ["left", "top", "bottom", "right"] as const

export default function TooltipSides() {
  return (
    <HStack gap={2} wrap="wrap">
      {sides.map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger render={<Button variant="outline" xstyle={styles.trigger} />}>
            {side}
          </TooltipTrigger>
          <TooltipContent side={side}>Add to library</TooltipContent>
        </Tooltip>
      ))}
    </HStack>
  )
}
