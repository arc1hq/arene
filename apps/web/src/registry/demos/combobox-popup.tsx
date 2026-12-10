import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { Field, FieldLabel } from "@ui/base/field"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@ui/base/combobox"

type Country = { code: string; label: string }

const countries: Country[] = [
  { code: "", label: "Select country" },
  { code: "ar", label: "Argentina" },
  { code: "au", label: "Australia" },
  { code: "br", label: "Brazil" },
  { code: "ca", label: "Canada" },
  { code: "cn", label: "China" },
  { code: "eg", label: "Egypt" },
  { code: "fr", label: "France" },
  { code: "de", label: "Germany" },
  { code: "jp", label: "Japan" },
  { code: "ke", label: "Kenya" },
  { code: "mx", label: "Mexico" },
  { code: "nz", label: "New Zealand" },
  { code: "za", label: "South Africa" },
  { code: "gb", label: "United Kingdom" },
  { code: "us", label: "United States" },
]

const styles = stylex.create({
  trigger: { width: "16rem", justifyContent: "space-between", fontWeight: 400 },
})

export default function ComboboxPopup() {
  return (
    <Field>
      <FieldLabel>Country</FieldLabel>
      <Combobox items={countries} defaultValue={countries[0]}>
        <ComboboxTrigger render={<Button variant="outline" xstyle={styles.trigger} />}>
          <ComboboxValue />
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxInput showTrigger={false} placeholder="Search" aria-label="Search countries" />
          <ComboboxEmpty>No items found.</ComboboxEmpty>
          <ComboboxList>
            {(item: Country) => (
              <ComboboxItem key={item.code} value={item}>
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  )
}
