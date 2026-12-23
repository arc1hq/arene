import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@ui/base/autocomplete"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./autocomplete.controls"

const tags = ["accessibility", "bug", "design", "docs", "feature", "fix", "release"]

export default function AutocompletePlayground({
  side,
  showClear,
  "aria-invalid": invalid,
  ...props
}: PlaygroundValues<typeof controls>) {
  return (
    <Autocomplete
      key={String(showClear)}
      items={tags}
      defaultValue={showClear ? "feature" : undefined}
    >
      <AutocompleteInput
        placeholder="e.g. feature"
        aria-label="Tag"
        xstyle={widths.narrow}
        showClear={showClear}
        aria-invalid={invalid || undefined}
        {...props}
      />
      <AutocompleteContent side={side}>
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
