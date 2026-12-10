import { useRef, useState, useTransition } from "react"
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass"
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompleteStatus,
  useAutocompleteFilter,
} from "@ui/base/autocomplete"
import { InputGroupAddon } from "@ui/base/input-group"
import { Spinner } from "@ui/base/spinner"
import { widths } from "@ui/theme/widths"

type Element = { symbol: string; name: string }

const elements: Element[] = [
  { symbol: "H", name: "Hydrogen" },
  { symbol: "He", name: "Helium" },
  { symbol: "Li", name: "Lithium" },
  { symbol: "Be", name: "Beryllium" },
  { symbol: "B", name: "Boron" },
  { symbol: "C", name: "Carbon" },
  { symbol: "N", name: "Nitrogen" },
  { symbol: "O", name: "Oxygen" },
  { symbol: "F", name: "Fluorine" },
  { symbol: "Ne", name: "Neon" },
  { symbol: "Na", name: "Sodium" },
  { symbol: "Mg", name: "Magnesium" },
  { symbol: "Al", name: "Aluminium" },
  { symbol: "Si", name: "Silicon" },
]

function search(query: string, contains: (item: string, query: string) => boolean) {
  return new Promise<Element[]>((resolve) => {
    setTimeout(() => {
      resolve(elements.filter((element) => contains(element.name, query)))
    }, 400)
  })
}

export default function AutocompleteAsync() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<Element[]>([])
  const [pending, startTransition] = useTransition()
  const latest = useRef("")
  const { contains } = useAutocompleteFilter()

  function onValueChange(next: string) {
    setQuery(next)
    latest.current = next
    if (next === "") {
      setResults([])
      return
    }
    startTransition(async () => {
      const found = await search(next, contains)
      if (latest.current === next) startTransition(() => setResults(found))
    })
  }

  const status = pending
    ? "Searching…"
    : query === ""
      ? null
      : results.length === 0
        ? `No element matches "${query}".`
        : `${results.length} ${results.length === 1 ? "result" : "results"}`

  return (
    <Autocomplete
      items={results}
      value={query}
      onValueChange={onValueChange}
      itemToStringValue={(element: Element) => element.name}
      filter={null}
    >
      <AutocompleteInput placeholder="Search elements" aria-label="Element" xstyle={widths.xs}>
        <InputGroupAddon>
          <MagnifyingGlassIcon aria-hidden="true" />
        </InputGroupAddon>
      </AutocompleteInput>
      <AutocompleteContent aria-busy={pending || undefined}>
        <AutocompleteStatus>
          {pending && <Spinner aria-hidden="true" />}
          {status}
        </AutocompleteStatus>
        <AutocompleteList>
          {(element: Element) => (
            <AutocompleteItem key={element.symbol} value={element}>
              {element.name}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}
