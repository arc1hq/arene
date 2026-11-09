import { Field, FieldLabel, FieldError } from "@ui/base/field"
import * as stylex from "@stylexjs/stylex"
import { Label } from "@ui/base/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ui/base/select"
import { VStack } from "@ui/base/stack"

const styles = stylex.create({
  field: { width: "100%", maxWidth: "12rem" },
  trigger: { width: "100%" },
})

const items = [
  { label: "Select a fruit", value: null },
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
]

function BareControl({ bare = false }: { bare?: boolean }) {
  return (
    <VStack gap={2} xstyle={styles.field}>
      {bare && <Label htmlFor={bare ? "select-invalid" : undefined}>Fruit</Label>}
      <Select items={items}>
        <SelectTrigger
          id={bare ? "select-invalid" : undefined}
          xstyle={styles.trigger}
          aria-invalid={bare || undefined}
          aria-describedby={bare ? "select-invalid-error" : undefined}
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <FieldError id={bare ? "select-invalid-error" : undefined}>Please select a fruit.</FieldError>
    </VStack>
  )
}

export default function InvalidExample() {
  return (
    <VStack gap={5}>
      <BareControl bare />
      <Field invalid>
        <FieldLabel>Fruit</FieldLabel>
        <BareControl />
      </Field>
    </VStack>
  )
}
