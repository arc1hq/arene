import * as stylex from "@stylexjs/stylex"
import { Slider } from "@ui/base/slider"

const styles = stylex.create({
  slider: { maxWidth: "20rem" },
})

export default function SliderDemo() {
  return <Slider defaultValue={[75]} max={100} step={1} xstyle={styles.slider} />
}
