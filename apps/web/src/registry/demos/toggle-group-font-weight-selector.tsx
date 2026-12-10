"use client"

import { useId, useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Field, FieldDescription, FieldTitle } from "@ui/base/field"
import { ToggleGroup, ToggleGroupItem } from "@ui/base/toggle-group"
import { Text } from "@ui/base/text"
import { radius, space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  item: { width: space.s16, height: space.s16, flexDirection: "column", borderRadius: radius.xl },
})
const weights = stylex.create({
  light: { fontWeight: 300 },
  normal: { fontWeight: 400 },
  medium: { fontWeight: 500 },
  bold: { fontWeight: 700 },
})

export default function ToggleGroupFontWeightSelector() {
  const id = useId()
  const [fontWeight, setFontWeight] = useState<keyof typeof weights>("normal")
  return (
    <Field>
      <FieldTitle id={id}>Font weight</FieldTitle>
      <ToggleGroup
        aria-labelledby={id}
        value={[fontWeight]}
        onValueChange={(value) => {
          if (value[0]) setFontWeight(value[0])
        }}
        variant="outline"
        spacing={2}
        size="lg"
      >
        {(["light", "normal", "medium", "bold"] as const).map((weight) => (
          <ToggleGroupItem key={weight} value={weight} xstyle={styles.item}>
            <Text size="xl2" aria-hidden="true" xstyle={weights[weight]}>
              Aa
            </Text>
            <Text size="xs" tone={weight === fontWeight ? undefined : "muted"}>
              {weight.charAt(0).toUpperCase() + weight.slice(1)}
            </Text>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <FieldDescription>Body text is set in the {fontWeight} weight.</FieldDescription>
    </Field>
  )
}
