"use client"

import { useState } from "react"
import { Button } from "@ui/base/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@ui/base/command"
import { CreditCardIcon } from "@phosphor-icons/react/dist/csr/CreditCard"
import { GearIcon } from "@phosphor-icons/react/dist/csr/Gear"
import { UserIcon } from "@phosphor-icons/react/dist/csr/User"
import type { Icon as PhosphorIcon } from "@phosphor-icons/react"

type Action = { value: string; label: string; icon: PhosphorIcon; shortcut: string }

const settings: Action[] = [
  { value: "profile", label: "Profile", icon: UserIcon, shortcut: "⌘P" },
  { value: "billing", label: "Billing", icon: CreditCardIcon, shortcut: "⌘B" },
  { value: "settings", label: "Settings", icon: GearIcon, shortcut: "⌘S" },
]

export default function CommandShortcuts() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open Menu
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command items={settings}>
          <CommandInput placeholder="Type a command or search..." aria-label="Search commands" />
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandList>
            <CommandGroup heading="Settings" items={settings}>
              {(item: Action) => (
                <CommandItem key={item.value} value={item} onClick={() => setOpen(false)}>
                  <item.icon />
                  <span>{item.label}</span>
                  <CommandShortcut>{item.shortcut}</CommandShortcut>
                </CommandItem>
              )}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}
