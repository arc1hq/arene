import * as stylex from "@stylexjs/stylex"
import { Label } from "@ui/base/label"
import { RadioGroup, RadioGroupItem } from "@ui/base/radio-group"
import { HStack } from "@ui/base/stack"

const styles = stylex.create({
  group: { width: "fit-content" },
})

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="kelvin" xstyle={styles.group}>
      <HStack gap={3} align="center">
        <RadioGroupItem value="celsius" id="scale-celsius" />
        <Label htmlFor="scale-celsius">Celsius</Label>
      </HStack>
      <HStack gap={3} align="center">
        <RadioGroupItem value="kelvin" id="scale-kelvin" />
        <Label htmlFor="scale-kelvin">Kelvin</Label>
      </HStack>
      <HStack gap={3} align="center">
        <RadioGroupItem value="fahrenheit" id="scale-fahrenheit" />
        <Label htmlFor="scale-fahrenheit">Fahrenheit</Label>
      </HStack>
    </RadioGroup>
  )
}
