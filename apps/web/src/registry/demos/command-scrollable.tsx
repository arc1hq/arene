"use client"

import { Fragment, useState } from "react"
import { Button } from "@ui/base/button"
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
import { BellIcon } from "@phosphor-icons/react/dist/csr/Bell"
import { CalculatorIcon } from "@phosphor-icons/react/dist/csr/Calculator"
import { CalendarBlankIcon } from "@phosphor-icons/react/dist/csr/CalendarBlank"
import { ClipboardTextIcon } from "@phosphor-icons/react/dist/csr/ClipboardText"
import { CodeIcon } from "@phosphor-icons/react/dist/csr/Code"
import { CopyIcon } from "@phosphor-icons/react/dist/csr/Copy"
import { CreditCardIcon } from "@phosphor-icons/react/dist/csr/CreditCard"
import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText"
import { FolderIcon } from "@phosphor-icons/react/dist/csr/Folder"
import { FolderPlusIcon } from "@phosphor-icons/react/dist/csr/FolderPlus"
import { QuestionIcon } from "@phosphor-icons/react/dist/csr/Question"
import { HouseIcon } from "@phosphor-icons/react/dist/csr/House"
import { ImageIcon } from "@phosphor-icons/react/dist/csr/Image"
import { TrayIcon } from "@phosphor-icons/react/dist/csr/Tray"
import { SquaresFourIcon } from "@phosphor-icons/react/dist/csr/SquaresFour"
import { ListIcon } from "@phosphor-icons/react/dist/csr/List"
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus"
import { ScissorsIcon } from "@phosphor-icons/react/dist/csr/Scissors"
import { GearIcon } from "@phosphor-icons/react/dist/csr/Gear"
import { TrashIcon } from "@phosphor-icons/react/dist/csr/Trash"
import { UserIcon } from "@phosphor-icons/react/dist/csr/User"
import { MagnifyingGlassPlusIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlassPlus"
import { MagnifyingGlassMinusIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlassMinus"
import type { Icon as PhosphorIcon } from "@phosphor-icons/react"

type Action = { value: string; label: string; icon: PhosphorIcon; shortcut?: string }
type Group = { value: string; items: Action[] }

const groups: Group[] = [
  {
    value: "Navigation",
    items: [
      { value: "home", label: "Home", icon: HouseIcon, shortcut: "⌘H" },
      { value: "inbox", label: "Inbox", icon: TrayIcon, shortcut: "⌘I" },
      { value: "documents", label: "Documents", icon: FileTextIcon, shortcut: "⌘D" },
      { value: "folders", label: "Folders", icon: FolderIcon, shortcut: "⌘F" },
    ],
  },
  {
    value: "Actions",
    items: [
      { value: "new-file", label: "New File", icon: PlusIcon, shortcut: "⌘N" },
      { value: "new-folder", label: "New Folder", icon: FolderPlusIcon, shortcut: "⇧⌘N" },
      { value: "copy", label: "Copy", icon: CopyIcon, shortcut: "⌘C" },
      { value: "cut", label: "Cut", icon: ScissorsIcon, shortcut: "⌘X" },
      { value: "paste", label: "Paste", icon: ClipboardTextIcon, shortcut: "⌘V" },
      { value: "delete", label: "Delete", icon: TrashIcon, shortcut: "⌫" },
    ],
  },
  {
    value: "View",
    items: [
      { value: "grid", label: "Grid View", icon: SquaresFourIcon },
      { value: "list", label: "List View", icon: ListIcon },
      { value: "zoom-in", label: "Zoom In", icon: MagnifyingGlassPlusIcon, shortcut: "⌘+" },
      { value: "zoom-out", label: "Zoom Out", icon: MagnifyingGlassMinusIcon, shortcut: "⌘-" },
    ],
  },
  {
    value: "Account",
    items: [
      { value: "profile", label: "Profile", icon: UserIcon, shortcut: "⌘P" },
      { value: "billing", label: "Billing", icon: CreditCardIcon, shortcut: "⌘B" },
      { value: "settings", label: "Settings", icon: GearIcon, shortcut: "⌘S" },
      { value: "notifications", label: "Notifications", icon: BellIcon },
      { value: "help", label: "Help & Support", icon: QuestionIcon },
    ],
  },
  {
    value: "Tools",
    items: [
      { value: "calculator", label: "Calculator", icon: CalculatorIcon },
      { value: "calendar", label: "Calendar", icon: CalendarBlankIcon },
      { value: "image-editor", label: "Image Editor", icon: ImageIcon },
      { value: "code-editor", label: "Code Editor", icon: CodeIcon },
    ],
  },
]

export default function CommandScrollable() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open Menu
      </Button>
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
