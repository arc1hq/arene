import * as stylex from "@stylexjs/stylex"
import { FileIcon } from "@phosphor-icons/react/dist/csr/File"
import { FolderIcon } from "@phosphor-icons/react/dist/csr/Folder"
import { QuestionIcon } from "@phosphor-icons/react/dist/csr/Question"
import { FloppyDiskIcon } from "@phosphor-icons/react/dist/csr/FloppyDisk"
import { GearIcon } from "@phosphor-icons/react/dist/csr/Gear"
import { TrashIcon } from "@phosphor-icons/react/dist/csr/Trash"

import {
  Menubar,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@ui/base/menubar"

const styles = stylex.create({ menubar: { width: "18rem" } })

export default function MenubarIcons() {
  return (
    <Menubar xstyle={styles.menubar}>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            <FileIcon aria-hidden="true" />
            New File <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            <FolderIcon aria-hidden="true" />
            Open Folder
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            <FloppyDiskIcon aria-hidden="true" />
            Save <MenubarShortcut>⌘S</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>More</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarItem>
              <GearIcon aria-hidden="true" />
              Settings
            </MenubarItem>
            <MenubarItem>
              <QuestionIcon aria-hidden="true" />
              Help
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem variant="destructive">
              <TrashIcon aria-hidden="true" />
              Delete
            </MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
