import { Meter, MeterLabel, MeterValue } from "@ui/base/meter"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./meter.controls"

export default function MeterPlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <Meter {...props} xstyle={widths.xs}>
      <MeterLabel>Storage Used</MeterLabel>
      <MeterValue />
    </Meter>
  )
}
