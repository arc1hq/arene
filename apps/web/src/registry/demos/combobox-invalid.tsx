import { VStack } from "@ui/base/stack"
import { Field, FieldLabel } from "@ui/base/field"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@ui/base/combobox"

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"] as const

function BareControl({ bare = false }: { bare?: boolean }) {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput
        placeholder="Select a framework"
        aria-label="Framework"
        aria-invalid={bare || undefined}
      />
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

export default function InvalidExample() {
  return (
    <VStack gap={5}>
      <BareControl bare />
      <Field invalid>
        <FieldLabel>Framework</FieldLabel>
        <BareControl />
      </Field>
    </VStack>
  )
}
