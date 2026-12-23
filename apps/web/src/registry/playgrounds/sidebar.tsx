import { useState } from "react"
import { GearIcon } from "@phosphor-icons/react/dist/csr/Gear"
import { HouseIcon } from "@phosphor-icons/react/dist/csr/House"
import { TrayIcon } from "@phosphor-icons/react/dist/csr/Tray"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@ui/base/sidebar"
import { VStack } from "@ui/base/stack"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./sidebar.controls"

function Layout({ variant, side, collapsible, defaultOpen }: PlaygroundValues<typeof controls>) {
  const [open, setOpen] = useState(defaultOpen)

  const sidebar = (
    <Sidebar side={side} collapsible={collapsible}>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive tooltip="Home">
                <HouseIcon aria-hidden="true" />
                <span>Home</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Inbox">
                <TrayIcon aria-hidden="true" />
                <span>Inbox</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings">
                <GearIcon aria-hidden="true" />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )

  return (
    <SidebarProvider variant={variant} open={open} onOpenChange={setOpen} style={{ minHeight: 0 }}>
      {side === "left" && sidebar}
      <SidebarInset>
        <VStack align={side === "right" ? "end" : "start"} padding={3}>
          <SidebarTrigger />
        </VStack>
      </SidebarInset>
      {side === "right" && sidebar}
    </SidebarProvider>
  )
}

export default function SidebarPlayground(props: PlaygroundValues<typeof controls>) {
  return <Layout key={String(props.defaultOpen)} {...props} />
}
