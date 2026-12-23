import { Label } from "@ui/base/label"
import { RadioGroup, RadioGroupItem } from "@ui/base/radio-group"
import { HStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./radio-group.controls"

export default function RadioGroupPlayground({
  defaultValue,
  disabled,
  "aria-invalid": invalid,
}: PlaygroundValues<typeof controls>) {
  return (
    <RadioGroup
      key={defaultValue}
      aria-label="Temperature scale"
      defaultValue={defaultValue}
      disabled={disabled}
      xstyle={widths.narrow}
    >
      <HStack gap={3} align="center">
        <RadioGroupItem value="celsius" id="celsius" aria-invalid={invalid} />
        <Label htmlFor="celsius" disabled={disabled}>
          Celsius
        </Label>
      </HStack>
      <HStack gap={3} align="center">
        <RadioGroupItem value="kelvin" id="kelvin" aria-invalid={invalid} />
        <Label htmlFor="kelvin" disabled={disabled}>
          Kelvin
        </Label>
      </HStack>
      <HStack gap={3} align="center">
        <RadioGroupItem value="fahrenheit" id="fahrenheit" aria-invalid={invalid} />
        <Label htmlFor="fahrenheit" disabled={disabled}>
          Fahrenheit
        </Label>
      </HStack>
    </RadioGroup>
  )
}
