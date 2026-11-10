"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Field, FieldContent, FieldDescription, FieldLabel, FieldTitle } from "@ui/base/field"
import { RadioGroup, RadioGroupItem } from "@ui/base/radio-group"
import { width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  group: { maxWidth: width.sm },
})

const plans = [
  { id: "plus", title: "Plus", description: "For individuals and small teams." },
  { id: "pro", title: "Pro", description: "For growing businesses." },
  { id: "enterprise", title: "Enterprise", description: "For large teams and enterprises." },
]

export default function RadioGroupChoiceCard() {
  const [plan, setPlan] = useState("plus")

  return (
    <RadioGroup value={plan} onValueChange={setPlan} xstyle={styles.group}>
      {plans.map((entry) => (
        <FieldLabel key={entry.id} htmlFor={`plan-${entry.id}`} checked={plan === entry.id}>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>{entry.title}</FieldTitle>
              <FieldDescription>{entry.description}</FieldDescription>
            </FieldContent>
            <RadioGroupItem value={entry.id} id={`plan-${entry.id}`} />
          </Field>
        </FieldLabel>
      ))}
    </RadioGroup>
  )
}
