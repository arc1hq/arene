import { HStack } from "@ui/base/stack"
import { BoldIcon, ItalicIcon } from "lucide-react"

import { Toggle } from "@ui/base/toggle"

export default function ToggleOutline() {
  return (
    <HStack wrap="wrap" align="center" gap={2}>
      <Toggle variant="outline" aria-label="Toggle italic">
        <ItalicIcon />
        Italic
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle bold">
        <BoldIcon />
        Bold
      </Toggle>
    </HStack>
  )
}
