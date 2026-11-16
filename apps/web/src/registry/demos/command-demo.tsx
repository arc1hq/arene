import { Fragment } from "react"
import * as stylex from "@stylexjs/stylex"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@ui/base/command"
import { radius, width } from "@ui/theme/tokens.stylex"
import { BellIcon } from "@phosphor-icons/react/dist/csr/Bell"
import { FilePlusIcon } from "@phosphor-icons/react/dist/csr/FilePlus"
import { GearIcon } from "@phosphor-icons/react/dist/csr/Gear"
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass"
import { MoonIcon } from "@phosphor-icons/react/dist/csr/Moon"
import { UsersIcon } from "@phosphor-icons/react/dist/csr/Users"
import type { Icon as PhosphorIcon } from "@phosphor-icons/react"

type Action = {
  value: string
  label: string
  icon: PhosphorIcon
  shortcut?: string
  disabled?: boolean
}
type Group = { value: string; items: Action[] }

const groups: Group[] = [
  {
    value: "Suggestions",
    items: [
      { value: "new-document", label: "New Document", icon: FilePlusIcon },
      { value: "search-files", label: "Search Files", icon: MagnifyingGlassIcon },
      { value: "toggle-theme", label: "Toggle Theme", icon: MoonIcon, disabled: true },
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

const styles = stylex.create({
  command: { maxWidth: width.sm, borderRadius: radius.lg, borderWidth: 1, borderStyle: "solid" },
})

export default function CommandDemo() {
  return (
    <Command items={groups} xstyle={styles.command}>
      <CommandInput placeholder="Type a command or search..." aria-label="Search commands" />
      <CommandEmpty>No results found.</CommandEmpty>
      <CommandList>
        {(group: Group, index: number) => (
          <Fragment key={group.value}>
            {index > 0 && <CommandSeparator />}
            <CommandGroup heading={group.value} items={group.items}>
              {(item: Action) => (
                <CommandItem key={item.value} value={item} disabled={item.disabled}>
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
  )
}
