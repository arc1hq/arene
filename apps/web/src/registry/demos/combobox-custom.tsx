import * as stylex from "@stylexjs/stylex"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@ui/base/combobox"
import { VStack } from "@ui/base/stack"
import { color, leading, text } from "@ui/theme/tokens.stylex"

type Country = { code: string; label: string; continent: string }

const countries: Country[] = [
  { code: "ar", label: "Argentina", continent: "South America" },
  { code: "au", label: "Australia", continent: "Oceania" },
  { code: "br", label: "Brazil", continent: "South America" },
  { code: "ca", label: "Canada", continent: "North America" },
  { code: "cn", label: "China", continent: "Asia" },
  { code: "eg", label: "Egypt", continent: "Africa" },
  { code: "fr", label: "France", continent: "Europe" },
  { code: "de", label: "Germany", continent: "Europe" },
  { code: "jp", label: "Japan", continent: "Asia" },
  { code: "ke", label: "Kenya", continent: "Africa" },
  { code: "mx", label: "Mexico", continent: "North America" },
  { code: "nz", label: "New Zealand", continent: "Oceania" },
  { code: "za", label: "South Africa", continent: "Africa" },
  { code: "gb", label: "United Kingdom", continent: "Europe" },
  { code: "us", label: "United States", continent: "North America" },
]

const styles = stylex.create({
  title: { whiteSpace: "nowrap", fontWeight: 500 },
  description: { color: color.mutedForeground, fontSize: text.xs, lineHeight: leading.xs },
})

export default function ComboboxCustom() {
  return (
    <Combobox items={countries} itemToStringLabel={(country: Country) => country.label}>
      <ComboboxInput placeholder="Search countries..." aria-label="Country" />
      <ComboboxContent>
        <ComboboxEmpty>No countries found.</ComboboxEmpty>
        <ComboboxList>
          {(country: Country) => (
            <ComboboxItem key={country.code} value={country}>
              <VStack gap={0.5}>
                <span {...stylex.props(styles.title)}>{country.label}</span>
                <span {...stylex.props(styles.description)}>
                  {country.continent} ({country.code})
                </span>
              </VStack>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
