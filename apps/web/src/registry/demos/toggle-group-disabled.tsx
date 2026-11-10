import { VStack } from "@ui/base/stack"
import { TextBIcon } from "@phosphor-icons/react/dist/csr/TextB"
import { TextItalicIcon } from "@phosphor-icons/react/dist/csr/TextItalic"
import { TextUnderlineIcon } from "@phosphor-icons/react/dist/csr/TextUnderline"

import { ToggleGroup, ToggleGroupItem } from "@ui/base/toggle-group"

export default function ToggleGroupDisabled() {
  return (
    <VStack gap={4}>
      <ToggleGroup aria-label="Formatting" disabled>
        <ToggleGroupItem value="bold" aria-label="Toggle bold">
          <TextBIcon aria-hidden="true" />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Toggle italic">
          <TextItalicIcon aria-hidden="true" />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Toggle underline">
          <TextUnderlineIcon aria-hidden="true" />
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup aria-label="Available formatting" multiple>
        <ToggleGroupItem value="bold" aria-label="Toggle bold">
          <TextBIcon aria-hidden="true" />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Toggle italic" disabled>
          <TextItalicIcon aria-hidden="true" />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Toggle underline">
          <TextUnderlineIcon aria-hidden="true" />
        </ToggleGroupItem>
      </ToggleGroup>
    </VStack>
  )
}
