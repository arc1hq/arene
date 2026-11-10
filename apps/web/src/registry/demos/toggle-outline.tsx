import { HStack } from "@ui/base/stack"
import { TextBIcon } from "@phosphor-icons/react/dist/csr/TextB"
import { TextItalicIcon } from "@phosphor-icons/react/dist/csr/TextItalic"

import { Toggle } from "@ui/base/toggle"

export default function ToggleOutline() {
  return (
    <HStack wrap="wrap" align="center" gap={2}>
      <Toggle variant="outline" aria-label="Toggle italic">
        <TextItalicIcon aria-hidden="true" />
        Italic
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle bold">
        <TextBIcon aria-hidden="true" />
        Bold
      </Toggle>
    </HStack>
  )
}
