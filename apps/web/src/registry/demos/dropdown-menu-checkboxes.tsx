import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@ui/base/dropdown-menu"

const styles = stylex.create({
  menu: { minWidth: "10rem" },
})

export default function DropdownMenuCheckboxes() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>Open</DropdownMenuTrigger>
      <DropdownMenuContent xstyle={styles.menu}>
        <DropdownMenuGroup>
          <DropdownMenuLabel>View</DropdownMenuLabel>
          <DropdownMenuCheckboxItem defaultChecked>Ruler</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem disabled>Outline</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Word Count</DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
