import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteSeparator,
} from "@ui/base/autocomplete"
import { widths } from "@ui/theme/widths"

const commands = [
  { value: "Pages", items: ["Dashboard", "Projects", "Billing", "Settings"] },
  { value: "Actions", items: ["New project", "Invite a teammate", "Export data"] },
  { value: "Help", items: ["Keyboard shortcuts", "Contact support"] },
]

type Group = (typeof commands)[number]

export default function AutocompleteGroups() {
  return (
    <Autocomplete items={commands}>
      <AutocompleteInput placeholder="Search" aria-label="Search" xstyle={widths.xs} />
      <AutocompleteContent>
        <AutocompleteEmpty>No results.</AutocompleteEmpty>
        <AutocompleteList>
          {(group: Group, index: number) => (
            <AutocompleteGroup key={group.value} items={group.items}>
              {index > 0 && <AutocompleteSeparator />}
              <AutocompleteLabel>{group.value}</AutocompleteLabel>
              <AutocompleteCollection>
                {(item: string) => (
                  <AutocompleteItem key={item} value={item}>
                    {item}
                  </AutocompleteItem>
                )}
              </AutocompleteCollection>
            </AutocompleteGroup>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}
