import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@ui/base/autocomplete"
import { Field, FieldDescription, FieldLabel } from "@ui/base/field"
import { widths } from "@ui/theme/widths"

const cities = [
  "Amsterdam",
  "Berlin",
  "Buenos Aires",
  "Cape Town",
  "Lisbon",
  "London",
  "Madrid",
  "Montreal",
  "Nairobi",
  "Paris",
  "Seoul",
  "Tokyo",
]

export default function AutocompleteField() {
  return (
    <Field xstyle={widths.xs}>
      <FieldLabel>City</FieldLabel>
      <Autocomplete items={cities}>
        <AutocompleteInput name="city" placeholder="Start typing a city" showClear />
        <AutocompleteContent>
          <AutocompleteEmpty>No match. Your entry is kept as typed.</AutocompleteEmpty>
          <AutocompleteList>
            {(city: string) => (
              <AutocompleteItem key={city} value={city}>
                {city}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
      <FieldDescription>Pick a suggestion or type any city.</FieldDescription>
    </Field>
  )
}
