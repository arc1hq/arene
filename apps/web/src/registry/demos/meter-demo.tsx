import * as stylex from "@stylexjs/stylex"
import { Meter, MeterLabel, MeterValue } from "@ui/base/meter"

const styles = stylex.create({ root: { width: "100%", maxWidth: "20rem" } })

export default function MeterDemo() {
  return (
    <Meter value={24} xstyle={styles.root}>
      <MeterLabel>Storage Used</MeterLabel>
      <MeterValue />
    </Meter>
  )
}
