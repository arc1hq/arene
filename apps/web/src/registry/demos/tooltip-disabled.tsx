import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui/base/tooltip"

const styles = stylex.create({
  wrapper: { display: "inline-block", width: "fit-content" },
})

export default function TooltipDisabled() {
  return (
    <Tooltip>
      <TooltipTrigger render={<span {...stylex.props(styles.wrapper)} />}>
        <Button variant="outline" disabled>
          Disabled
        </Button>
      </TooltipTrigger>
      <TooltipContent>This feature is currently unavailable</TooltipContent>
    </Tooltip>
  )
}
