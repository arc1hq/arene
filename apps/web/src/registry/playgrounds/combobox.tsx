import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@ui/base/combobox"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./combobox.controls"

const typefaces = ["Geist", "Inter", "Manrope", "Source Serif", "JetBrains Mono"]

export default function ComboboxPlayground({
  side,
  showClear,
  "aria-invalid": invalid,
  ...props
}: PlaygroundValues<typeof controls>) {
  return (
    <Combobox
      key={String(showClear)}
      items={typefaces}
      defaultValue={showClear ? "Geist" : undefined}
    >
      <ComboboxInput
        placeholder="Select a typeface"
        aria-label="Typeface"
        showClear={showClear}
        aria-invalid={invalid || undefined}
        {...props}
      />
      <ComboboxContent side={side}>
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
