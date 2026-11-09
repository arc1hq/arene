import * as stylex from "@stylexjs/stylex"
import { Progress, ProgressLabel, ProgressValue } from "@ui/base/progress"

const styles = stylex.create({
  progress: { width: "100%", maxWidth: "24rem" },
})

export default function ProgressLabelDemo() {
  return (
    <Progress value={56} xstyle={styles.progress}>
      <ProgressLabel>Upload progress</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}
