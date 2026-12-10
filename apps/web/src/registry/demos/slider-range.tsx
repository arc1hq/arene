import * as stylex from "@stylexjs/stylex"
import { Slider } from "@ui/base/slider"
import { width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  slider: { maxWidth: width.xs },
})

export default function SliderRange() {
  return (
    <Slider
      getAriaLabel={(index) => (index === 0 ? "Minimum price" : "Maximum price")}
      defaultValue={[25, 50]}
      max={100}
      step={5}
      xstyle={styles.slider}
    />
  )
}
