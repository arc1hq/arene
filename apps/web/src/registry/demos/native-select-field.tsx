import { Field, FieldDescription, FieldLabel } from "@ui/base/field"
import { NativeSelect, NativeSelectOption } from "@ui/base/native-select"
import { widths } from "@ui/theme/widths"

const countries = [
  "Argentina",
  "Australia",
  "Brazil",
  "Canada",
  "France",
  "Germany",
  "India",
  "Japan",
  "Kenya",
  "Mexico",
  "Norway",
  "Spain",
  "United Kingdom",
  "United States",
]

export default function NativeSelectField() {
  return (
    <Field xstyle={widths.xs}>
      <FieldLabel>Country</FieldLabel>
      <NativeSelect name="country" defaultValue="" xstyle={widths.xs}>
        <NativeSelectOption value="" disabled>
          Select a country
        </NativeSelectOption>
        {countries.map((country) => (
          <NativeSelectOption key={country} value={country}>
            {country}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      <FieldDescription>Used to work out tax on your invoices.</FieldDescription>
    </Field>
  )
}
