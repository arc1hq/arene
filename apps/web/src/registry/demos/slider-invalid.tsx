import { Slider } from "@ui/base/slider"
import { Field, FieldLabel, FieldError } from "@ui/base/field"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"

export default function SliderInvalid() {
  return (
    <VStack gap={5} width="100%" maxWidth="24rem">
      <VStack gap={2}>
        <Label id="slider-invalid-bare">Volume</Label>
        <Slider
          aria-labelledby="slider-invalid-bare"
          defaultValue={25}
          aria-invalid
          aria-describedby="slider-invalid-bare-error"
        />
        <FieldError id="slider-invalid-bare-error">Choose a volume.</FieldError>
      </VStack>
      <Field invalid>
        <FieldLabel>Volume</FieldLabel>
        <Slider defaultValue={25} />
        <FieldError>Choose a volume.</FieldError>
      </Field>
    </VStack>
  )
}
