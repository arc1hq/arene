import { Button } from "@ui/base/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@ui/base/dropdown-menu"
import { CreditCardIcon } from "@phosphor-icons/react/dist/csr/CreditCard"
import { SignOutIcon } from "@phosphor-icons/react/dist/csr/SignOut"
import { GearIcon } from "@phosphor-icons/react/dist/csr/Gear"
import { UserIcon } from "@phosphor-icons/react/dist/csr/User"

export default function DropdownMenuIcons() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>Open</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <UserIcon aria-hidden="true" />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CreditCardIcon aria-hidden="true" />
          Billing
        </DropdownMenuItem>
        <DropdownMenuItem>
          <GearIcon aria-hidden="true" />
          Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <SignOutIcon aria-hidden="true" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
