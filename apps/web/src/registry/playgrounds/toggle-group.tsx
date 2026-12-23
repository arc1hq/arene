import { TextBIcon } from "@phosphor-icons/react/dist/csr/TextB"
import { TextItalicIcon } from "@phosphor-icons/react/dist/csr/TextItalic"
import { TextUnderlineIcon } from "@phosphor-icons/react/dist/csr/TextUnderline"
import { ToggleGroup, ToggleGroupItem } from "@ui/base/toggle-group"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./toggle-group.controls"

export default function ToggleGroupPlayground({
  multiple,
  spacing,
  ...props
}: PlaygroundValues<typeof controls>) {
  return (
    <ToggleGroup
      key={String(multiple)}
      aria-label="Formatting"
      {...props}
      spacing={spacing as 0 | 1 | 2 | 3 | 4}
      multiple={multiple}
      defaultValue={multiple ? ["bold", "italic"] : ["bold"]}
    >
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
  )
}
