"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Field, FieldLabel } from "@ui/base/field"
import { Slider } from "@ui/base/slider"
import { HStack } from "@ui/base/stack"
import { color, leading, text } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  value: {
    color: color.mutedForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontVariantNumeric: "tabular-nums",
  },
})

export default function SliderControlled() {
  const [value, setValue] = useState([0.3, 0.7])

  return (
    <Field xstyle={widths.xs}>
      <HStack gap={2} align="center" justify="between">
        <FieldLabel>Temperature</FieldLabel>
        <span {...stylex.props(styles.value)}>{value.join(", ")}</span>
      </HStack>
      <Slider value={value} onValueChange={setValue} min={0} max={1} step={0.1} />
    </Field>
  )
}
