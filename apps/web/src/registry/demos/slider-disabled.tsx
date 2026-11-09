import { VStack } from "@ui/base/stack"
import { Field, FieldLabel } from "@ui/base/field"
import * as stylex from "@stylexjs/stylex"
import { Slider } from "@ui/base/slider"

const styles = stylex.create({
  slider: { maxWidth: "20rem" },
})

function BareDisabled() {
  return <Slider defaultValue={[50]} max={100} step={1} disabled xstyle={styles.slider} />
}

export default function DisabledExample() {
  return (
    <VStack gap={5}>
      <BareDisabled />
      <Field disabled>
        <FieldLabel>Volume</FieldLabel>
        <Slider defaultValue={50} />
      </Field>
    </VStack>
  )
}
