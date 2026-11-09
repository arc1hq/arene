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
import {
  Bell,
  Calculator,
  Calendar,
  ClipboardPaste,
  Code,
  Copy,
  CreditCard,
  FileText,
  Folder,
  FolderPlus,
  HelpCircle,
  Home,
  Image,
  Inbox,
  LayoutGrid,
  List,
  Plus,
  Scissors,
  Settings,
  Trash,
  User,
  ZoomIn,
  ZoomOut,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

type Action = { value: string; label: string; icon: LucideIcon; shortcut?: string }
type Group = { value: string; items: Action[] }

const groups: Group[] = [
  {
    value: "Navigation",
    items: [
      { value: "home", label: "Home", icon: Home, shortcut: "⌘H" },
      { value: "inbox", label: "Inbox", icon: Inbox, shortcut: "⌘I" },
      { value: "documents", label: "Documents", icon: FileText, shortcut: "⌘D" },
      { value: "folders", label: "Folders", icon: Folder, shortcut: "⌘F" },
    ],
  },
  {
    value: "Actions",
    items: [
      { value: "new-file", label: "New File", icon: Plus, shortcut: "⌘N" },
      { value: "new-folder", label: "New Folder", icon: FolderPlus, shortcut: "⇧⌘N" },
      { value: "copy", label: "Copy", icon: Copy, shortcut: "⌘C" },
      { value: "cut", label: "Cut", icon: Scissors, shortcut: "⌘X" },
      { value: "paste", label: "Paste", icon: ClipboardPaste, shortcut: "⌘V" },
      { value: "delete", label: "Delete", icon: Trash, shortcut: "⌫" },
    ],
  },
  {
    value: "View",
    items: [
      { value: "grid", label: "Grid View", icon: LayoutGrid },
      { value: "list", label: "List View", icon: List },
      { value: "zoom-in", label: "Zoom In", icon: ZoomIn, shortcut: "⌘+" },
      { value: "zoom-out", label: "Zoom Out", icon: ZoomOut, shortcut: "⌘-" },
    ],
  },
  {
    value: "Account",
    items: [
      { value: "profile", label: "Profile", icon: User, shortcut: "⌘P" },
      { value: "billing", label: "Billing", icon: CreditCard, shortcut: "⌘B" },
      { value: "settings", label: "Settings", icon: Settings, shortcut: "⌘S" },
      { value: "notifications", label: "Notifications", icon: Bell },
      { value: "help", label: "Help & Support", icon: HelpCircle },
    ],
  },
  {
    value: "Tools",
    items: [
      { value: "calculator", label: "Calculator", icon: Calculator },
      { value: "calendar", label: "Calendar", icon: Calendar },
      { value: "image-editor", label: "Image Editor", icon: Image },
      { value: "code-editor", label: "Code Editor", icon: Code },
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
