import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@ui/base/autocomplete"
import { widths } from "@ui/theme/widths"

const tags = [
  "accessibility",
  "animation",
  "bug",
  "design",
  "docs",
  "feature",
  "fix",
  "performance",
  "refactor",
  "release",
  "security",
  "testing",
]

export default function AutocompleteDemo() {
  return (
    <Autocomplete items={tags}>
      <AutocompleteInput placeholder="e.g. feature" aria-label="Tag" xstyle={widths.narrow} />
      <AutocompleteContent>
        <AutocompleteEmpty>No tags found.</AutocompleteEmpty>
        <AutocompleteList>
          {(tag: string) => (
            <AutocompleteItem key={tag} value={tag}>
              {tag}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}
