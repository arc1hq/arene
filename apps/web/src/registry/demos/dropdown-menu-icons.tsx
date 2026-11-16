import { Button } from "@ui/base/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@ui/base/dropdown-menu"
import { ChartBarIcon } from "@phosphor-icons/react/dist/csr/ChartBar"
import { SignOutIcon } from "@phosphor-icons/react/dist/csr/SignOut"
import { GearIcon } from "@phosphor-icons/react/dist/csr/Gear"
import { UsersIcon } from "@phosphor-icons/react/dist/csr/Users"

export default function DropdownMenuIcons() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>Open</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <UsersIcon aria-hidden="true" />
          Members
        </DropdownMenuItem>
        <DropdownMenuItem>
          <ChartBarIcon aria-hidden="true" />
          Usage
        </DropdownMenuItem>
        <DropdownMenuItem>
          <GearIcon aria-hidden="true" />
          Preferences
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <SignOutIcon aria-hidden="true" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
