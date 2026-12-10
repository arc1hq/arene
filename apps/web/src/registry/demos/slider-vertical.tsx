import { Slider } from "@ui/base/slider"
import { HStack } from "@ui/base/stack"

export default function SliderVertical() {
  return (
    <HStack gap={6} align="center" justify="center">
      <Slider aria-label="Bass" defaultValue={[50]} max={100} step={1} orientation="vertical" />
      <Slider aria-label="Treble" defaultValue={[25]} max={100} step={1} orientation="vertical" />
    </HStack>
  )
}
