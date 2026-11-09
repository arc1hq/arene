import * as stylex from "@stylexjs/stylex"
import { Slider } from "@ui/base/slider"

const styles = stylex.create({
  slider: { maxWidth: "20rem" },
})

export default function SliderMultiple() {
  return <Slider defaultValue={[10, 20, 70]} max={100} step={10} xstyle={styles.slider} />
}
