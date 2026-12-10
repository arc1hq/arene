import * as stylex from "@stylexjs/stylex"
import { Slider } from "@ui/base/slider"
import { width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  slider: { maxWidth: width.xs },
})

export default function SliderDemo() {
  return (
    <Slider aria-label="Volume" defaultValue={[75]} max={100} step={1} xstyle={styles.slider} />
  )
}
