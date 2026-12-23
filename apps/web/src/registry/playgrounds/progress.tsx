import { Progress, ProgressLabel, ProgressValue } from "@ui/base/progress"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./progress.controls"

export default function ProgressPlayground({ value, max }: PlaygroundValues<typeof controls>) {
  return (
    <Progress
      value={value}
      max={max}
      format={{ style: "unit", unit: "megabyte" }}
      xstyle={widths.sm}
    >
      <ProgressLabel>Uploading dataset</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}
