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
import { CalculatorIcon } from "@phosphor-icons/react/dist/csr/Calculator"
import { CalendarBlankIcon } from "@phosphor-icons/react/dist/csr/CalendarBlank"
import { CreditCardIcon } from "@phosphor-icons/react/dist/csr/CreditCard"
import { GearIcon } from "@phosphor-icons/react/dist/csr/Gear"
import { SmileyIcon } from "@phosphor-icons/react/dist/csr/Smiley"
import { UserIcon } from "@phosphor-icons/react/dist/csr/User"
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
      { value: "calendar", label: "Calendar", icon: CalendarBlankIcon },
      { value: "emoji", label: "Search Emoji", icon: SmileyIcon },
      { value: "calculator", label: "Calculator", icon: CalculatorIcon, disabled: true },
    ],
  },
  {
    value: "Settings",
    items: [
      { value: "profile", label: "Profile", icon: UserIcon, shortcut: "⌘P" },
      { value: "billing", label: "Billing", icon: CreditCardIcon, shortcut: "⌘B" },
      { value: "settings", label: "Settings", icon: GearIcon, shortcut: "⌘S" },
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
