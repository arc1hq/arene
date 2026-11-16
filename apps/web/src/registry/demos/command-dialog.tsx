"use client"

import { Fragment, useEffect, useState } from "react"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@ui/base/command"
import { Kbd, KbdGroup } from "@ui/base/kbd"
import { BellIcon } from "@phosphor-icons/react/dist/csr/Bell"
import { FilePlusIcon } from "@phosphor-icons/react/dist/csr/FilePlus"
import { GearIcon } from "@phosphor-icons/react/dist/csr/Gear"
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass"
import { MoonIcon } from "@phosphor-icons/react/dist/csr/Moon"
import { UsersIcon } from "@phosphor-icons/react/dist/csr/Users"
import type { Icon as PhosphorIcon } from "@phosphor-icons/react"
import { Text } from "@ui/base/text"

type Action = { value: string; label: string; icon: PhosphorIcon; shortcut?: string }
type Group = { value: string; items: Action[] }

const groups: Group[] = [
  {
    value: "Suggestions",
    items: [
      { value: "new-document", label: "New Document", icon: FilePlusIcon },
      { value: "search-files", label: "Search Files", icon: MagnifyingGlassIcon },
      { value: "toggle-theme", label: "Toggle Theme", icon: MoonIcon },
    ],
  },
  {
    value: "Settings",
    items: [
      { value: "members", label: "Members", icon: UsersIcon, shortcut: "⌘M" },
      { value: "notifications", label: "Notifications", icon: BellIcon, shortcut: "⇧⌘N" },
      { value: "preferences", label: "Preferences", icon: GearIcon, shortcut: "⌘," },
    ],
  },
]

export default function CommandDialogDemo() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (event.key === "j" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  return (
    <>
      <Text render={<p />} size="sm" tone="muted">
        Press{" "}
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>J</Kbd>
        </KbdGroup>
      </Text>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command items={groups}>
          <CommandInput placeholder="Type a command or search..." aria-label="Search commands" />
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandList>
            {(group: Group, index: number) => (
              <Fragment key={group.value}>
                {index > 0 && <CommandSeparator />}
                <CommandGroup heading={group.value} items={group.items}>
                  {(item: Action) => (
                    <CommandItem key={item.value} value={item} onClick={() => setOpen(false)}>
                      <item.icon />
                      <span>{item.label}</span>
                      {item.shortcut && <CommandShortcut>{item.shortcut}</CommandShortcut>}
                    </CommandItem>
                  )}
                </CommandGroup>
              </Fragment>
            )}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}
