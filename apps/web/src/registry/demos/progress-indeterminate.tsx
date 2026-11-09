import * as stylex from "@stylexjs/stylex"
import { Progress, ProgressLabel } from "@ui/base/progress"

const styles = stylex.create({
  progress: { width: "100%", maxWidth: "24rem" },
})

export default function ProgressIndeterminate() {
  return (
    <Progress value={null} xstyle={styles.progress}>
      <ProgressLabel>Preparing export</ProgressLabel>
    </Progress>
  )
}
