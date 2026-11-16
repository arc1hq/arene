import { VStack } from "@ui/base/stack"
import { Field, FieldLabel } from "@ui/base/field"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@ui/base/combobox"

const typefaces = ["Geist", "Inter", "Manrope", "Source Serif", "JetBrains Mono"] as const

function BareControl({ bare = false }: { bare?: boolean }) {
  return (
    <Combobox items={typefaces}>
      <ComboboxInput
        placeholder="Select a typeface"
        aria-label="Typeface"
        aria-invalid={bare || undefined}
      />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

export default function InvalidExample() {
  return (
    <VStack gap={5}>
      <BareControl bare />
      <Field invalid>
        <FieldLabel>Typeface</FieldLabel>
        <BareControl />
      </Field>
    </VStack>
  )
}
