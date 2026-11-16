import { Progress, ProgressLabel, ProgressValue } from "@ui/base/progress"
import { widths } from "@ui/theme/widths"

export default function ProgressLabelDemo() {
  return (
    <Progress value={56} xstyle={widths.sm}>
      <ProgressLabel>Uploading dataset</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}
