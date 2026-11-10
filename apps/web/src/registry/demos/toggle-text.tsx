import { TextItalicIcon } from "@phosphor-icons/react/dist/csr/TextItalic"

import { Toggle } from "@ui/base/toggle"

export default function ToggleText() {
  return (
    <Toggle aria-label="Toggle italic">
      <TextItalicIcon aria-hidden="true" />
      Italic
    </Toggle>
  )
}
