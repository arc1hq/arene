import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass"
import { Input } from "@ui/base/input"
import { InputGroup, InputGroupAddon, InputGroupText } from "@ui/base/input-group"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./input-group.controls"

export default function InputGroupPlayground({
  align,
  ...props
}: PlaygroundValues<typeof controls>) {
  return (
    <InputGroup {...props} xstyle={widths.xs}>
      <Input placeholder="Search projects" aria-label="Search projects" readOnly={props.readOnly} />
      <InputGroupAddon>
        <MagnifyingGlassIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupAddon align={align}>
        <InputGroupText>12 results</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  )
}
