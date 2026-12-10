import * as stylex from "@stylexjs/stylex"
import { Slider } from "@ui/base/slider"
import { width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  slider: { maxWidth: width.xs },
})

export default function SliderMultiple() {
  return (
    <Slider
      getAriaLabel={(index) => `Stop ${index + 1}`}
      defaultValue={[10, 20, 70]}
      max={100}
      step={10}
      xstyle={styles.slider}
    />
  )
}
