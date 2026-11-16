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

export default function ComboboxDisabled() {
  return (
    <Field disabled>
      <FieldLabel>Typeface</FieldLabel>
      <Combobox items={typefaces}>
        <ComboboxInput placeholder="Select a typeface" />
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
    </Field>
  )
}
