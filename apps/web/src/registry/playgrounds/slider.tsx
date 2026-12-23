import { Slider } from "@ui/base/slider"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./slider.controls"

export default function SliderPlayground(props: PlaygroundValues<typeof controls>) {
  return <Slider aria-label="Volume" defaultValue={[75]} {...props} xstyle={widths.xs} />
}
