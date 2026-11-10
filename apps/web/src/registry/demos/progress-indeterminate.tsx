import { Progress, ProgressLabel } from "@ui/base/progress"
import { widths } from "@ui/theme/widths"

export default function ProgressIndeterminate() {
  return (
    <Progress value={null} xstyle={widths.sm}>
      <ProgressLabel>Preparing export</ProgressLabel>
    </Progress>
  )
}
