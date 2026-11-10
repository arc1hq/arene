import { Input } from "@ui/base/input"
import { InputGroup, InputGroupAddon } from "@ui/base/input-group"
import { Kbd, KbdGroup } from "@ui/base/kbd"
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass"
import { widths } from "@ui/theme/widths"

export default function KbdInputGroup() {
  return (
    <InputGroup xstyle={widths.xs}>
      <Input placeholder="Search..." aria-label="Search" />
      <InputGroupAddon>
        <MagnifyingGlassIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </InputGroupAddon>
    </InputGroup>
  )
}
