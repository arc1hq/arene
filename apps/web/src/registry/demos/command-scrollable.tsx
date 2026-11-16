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
import { ArchiveIcon } from "@phosphor-icons/react/dist/csr/Archive"
import { BellIcon } from "@phosphor-icons/react/dist/csr/Bell"
import { CalendarBlankIcon } from "@phosphor-icons/react/dist/csr/CalendarBlank"
import { ChartBarIcon } from "@phosphor-icons/react/dist/csr/ChartBar"
import { ClockIcon } from "@phosphor-icons/react/dist/csr/Clock"
import { CodeIcon } from "@phosphor-icons/react/dist/csr/Code"
import { CopyIcon } from "@phosphor-icons/react/dist/csr/Copy"
import { FilePlusIcon } from "@phosphor-icons/react/dist/csr/FilePlus"
import { FolderPlusIcon } from "@phosphor-icons/react/dist/csr/FolderPlus"
import { GearIcon } from "@phosphor-icons/react/dist/csr/Gear"
import { ImageIcon } from "@phosphor-icons/react/dist/csr/Image"
import { MathOperationsIcon } from "@phosphor-icons/react/dist/csr/MathOperations"
import { MinusIcon } from "@phosphor-icons/react/dist/csr/Minus"
import { QuestionIcon } from "@phosphor-icons/react/dist/csr/Question"
import { StarIcon } from "@phosphor-icons/react/dist/csr/Star"
import { TableIcon } from "@phosphor-icons/react/dist/csr/Table"
import { TextBIcon } from "@phosphor-icons/react/dist/csr/TextB"
import { TextHIcon } from "@phosphor-icons/react/dist/csr/TextH"
import { TextItalicIcon } from "@phosphor-icons/react/dist/csr/TextItalic"
import { TrashIcon } from "@phosphor-icons/react/dist/csr/Trash"
import { UploadSimpleIcon } from "@phosphor-icons/react/dist/csr/UploadSimple"
import { UsersIcon } from "@phosphor-icons/react/dist/csr/Users"
import { UsersThreeIcon } from "@phosphor-icons/react/dist/csr/UsersThree"
import type { Icon as PhosphorIcon } from "@phosphor-icons/react"

type Action = { value: string; label: string; icon: PhosphorIcon; shortcut?: string }
type Group = { value: string; items: Action[] }

const groups: Group[] = [
  {
    value: "Go to",
    items: [
      { value: "recent", label: "Recent", icon: ClockIcon, shortcut: "⌘1" },
      { value: "starred", label: "Starred", icon: StarIcon, shortcut: "⌘2" },
      { value: "shared", label: "Shared with Me", icon: UsersIcon, shortcut: "⌘3" },
      { value: "archive", label: "Archive", icon: ArchiveIcon, shortcut: "⌘4" },
    ],
  },
  {
    value: "Create",
    items: [
      { value: "new-document", label: "New Document", icon: FilePlusIcon, shortcut: "⌘N" },
      { value: "new-folder", label: "New Folder", icon: FolderPlusIcon, shortcut: "⇧⌘N" },
      { value: "new-table", label: "New Table", icon: TableIcon },
      { value: "upload", label: "Upload File", icon: UploadSimpleIcon, shortcut: "⌘U" },
      { value: "duplicate", label: "Duplicate", icon: CopyIcon, shortcut: "⌘D" },
      { value: "delete", label: "Delete", icon: TrashIcon, shortcut: "⌫" },
    ],
  },
  {
    value: "Format",
    items: [
      { value: "bold", label: "Bold", icon: TextBIcon, shortcut: "⌘B" },
      { value: "italic", label: "Italic", icon: TextItalicIcon, shortcut: "⌘I" },
      { value: "heading", label: "Heading", icon: TextHIcon, shortcut: "⌥⌘1" },
      { value: "code-block", label: "Code Block", icon: CodeIcon, shortcut: "⌥⌘C" },
    ],
  },
  {
    value: "Workspace",
    items: [
      { value: "members", label: "Members", icon: UsersThreeIcon },
      { value: "notifications", label: "Notifications", icon: BellIcon },
      { value: "preferences", label: "Preferences", icon: GearIcon, shortcut: "⌘," },
      { value: "usage", label: "Usage", icon: ChartBarIcon },
      { value: "help", label: "Help", icon: QuestionIcon },
    ],
  },
  {
    value: "Insert",
    items: [
      { value: "image", label: "Image", icon: ImageIcon },
      { value: "date", label: "Date", icon: CalendarBlankIcon },
      { value: "equation", label: "Equation", icon: MathOperationsIcon },
      { value: "divider", label: "Divider", icon: MinusIcon },
    ],
  },
]

export default function CommandScrollable() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open palette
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
