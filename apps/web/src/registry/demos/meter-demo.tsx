import { Meter, MeterLabel, MeterValue } from "@ui/base/meter"
import { widths } from "@ui/theme/widths"

export default function MeterDemo() {
  return (
    <Meter value={24} xstyle={widths.xs}>
      <MeterLabel>Storage Used</MeterLabel>
      <MeterValue />
    </Meter>
  )
}
