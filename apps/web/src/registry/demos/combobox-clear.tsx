import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@ui/base/combobox"

const typefaces = ["Geist", "Inter", "Manrope", "Source Serif", "JetBrains Mono"] as const

export default function ComboboxClear() {
  return (
    <Combobox items={typefaces} defaultValue={typefaces[0]}>
      <ComboboxInput placeholder="Select a typeface" aria-label="Typeface" showClear />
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
