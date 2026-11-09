import * as stylex from "@stylexjs/stylex"
import { VStack } from "@ui/base/stack"
import { space } from "@ui/theme/tokens.stylex"
import { useState } from "react"
import { Checkbox } from "@ui/base/checkbox"
import { CheckboxGroup } from "@ui/base/checkbox-group"
import { Field, FieldItem, FieldLabel } from "@ui/base/field"
const styles = stylex.create({ children: { marginInlineStart: space.s4 } })
const values = ["fuji", "gala", "granny-smith"]
export default function CheckboxGroupParent() {
  const [value, setValue] = useState(["fuji"])
  return (
    <Field>
      <CheckboxGroup aria-label="Apples" allValues={values} value={value} onValueChange={setValue}>
        <FieldItem>
          <FieldLabel>
            <Checkbox parent />
            Apples
          </FieldLabel>
        </FieldItem>
        <VStack gap={3} xstyle={styles.children}>
          {[
            ["fuji", "Fuji"],
            ["gala", "Gala"],
            ["granny-smith", "Granny Smith"],
          ].map(([value, label]) => (
            <FieldItem key={value}>
              <FieldLabel>
                <Checkbox value={value} />
                {label}
              </FieldLabel>
            </FieldItem>
          ))}
        </VStack>
      </CheckboxGroup>
    </Field>
  )
}
