import { Button } from "@ui/base/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from "@ui/base/dropdown-menu"

export default function DropdownMenuLinks() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>Open</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLinkItem href="#installation">Installation</DropdownMenuLinkItem>
        <DropdownMenuLinkItem href="#usage">Usage</DropdownMenuLinkItem>
        <DropdownMenuLinkItem href="#api-reference" disabled>
          API reference
        </DropdownMenuLinkItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
