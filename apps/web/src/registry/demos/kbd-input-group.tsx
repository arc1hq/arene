import * as stylex from "@stylexjs/stylex"
import { Input } from "@ui/base/input"
import { InputGroup, InputGroupAddon } from "@ui/base/input-group"
import { Kbd, KbdGroup } from "@ui/base/kbd"
import { Search } from "lucide-react"

const styles = stylex.create({
  group: { width: "100%", maxWidth: "20rem" },
})

export default function KbdInputGroup() {
  return (
    <InputGroup xstyle={styles.group}>
      <Input placeholder="Search..." aria-label="Search" />
      <InputGroupAddon>
        <Search />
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
