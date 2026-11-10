/* oxlint-disable jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label */
"use client"

import { visibility } from "@ui/theme/visibility"
import type { ElementType } from "react"
import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Avatar, AvatarFallback, AvatarImage } from "@ui/base/avatar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@ui/base/breadcrumb"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  collapsibleStyles,
} from "@ui/base/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@ui/base/dropdown-menu"
import { Separator } from "@ui/base/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  sidebarStyles,
  useSidebar,
} from "@ui/base/sidebar"
import { HStack, VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, radius, space } from "@ui/theme/tokens.stylex"
import { WaveformIcon } from "@phosphor-icons/react/dist/csr/Waveform"
import { SealCheckIcon } from "@phosphor-icons/react/dist/csr/SealCheck"
import { BellIcon } from "@phosphor-icons/react/dist/csr/Bell"
import { BookOpenIcon } from "@phosphor-icons/react/dist/csr/BookOpen"
import { RobotIcon } from "@phosphor-icons/react/dist/csr/Robot"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"
import { CaretUpDownIcon } from "@phosphor-icons/react/dist/csr/CaretUpDown"
import { CommandIcon } from "@phosphor-icons/react/dist/csr/Command"
import { CreditCardIcon } from "@phosphor-icons/react/dist/csr/CreditCard"
import { FolderIcon } from "@phosphor-icons/react/dist/csr/Folder"
import { ArrowBendUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowBendUpRight"
import { FrameCornersIcon } from "@phosphor-icons/react/dist/csr/FrameCorners"
import { CardsIcon } from "@phosphor-icons/react/dist/csr/Cards"
import { SignOutIcon } from "@phosphor-icons/react/dist/csr/SignOut"
import { MapTrifoldIcon } from "@phosphor-icons/react/dist/csr/MapTrifold"
import { DotsThreeIcon } from "@phosphor-icons/react/dist/csr/DotsThree"
import { ChartPieIcon } from "@phosphor-icons/react/dist/csr/ChartPie"
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus"
import { SlidersHorizontalIcon } from "@phosphor-icons/react/dist/csr/SlidersHorizontal"
import { SparkleIcon } from "@phosphor-icons/react/dist/csr/Sparkle"
import { TerminalWindowIcon } from "@phosphor-icons/react/dist/csr/TerminalWindow"
import { TrashIcon } from "@phosphor-icons/react/dist/csr/Trash"

const sidebarPrimary = "light-dark(oklch(0.205 0 0), oklch(0.922 0 0))"
const sidebarPrimaryForeground = "light-dark(oklch(0.985 0 0), oklch(0.205 0 0))"

const styles = stylex.create({
  logo: {
    display: "flex",
    aspectRatio: "1",
    width: space.s8,
    height: space.s8,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.lg,
    backgroundColor: sidebarPrimary,
    color: sidebarPrimaryForeground,
  },
  lines: { display: "grid", flexGrow: 1, minWidth: 0, textAlign: "left" },
  trailing: { marginInlineStart: "auto" },
  menu: { minWidth: "14rem" },
  teamLogo: {
    display: "flex",
    width: space.s6,
    height: space.s6,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: "solid",
    "--carbon-icon-size": space.s3_5,
  },
  muted: { color: color.mutedForeground },
  header: { height: space.s16, flexShrink: 0 },
  headerRule: { height: space.s4 },
  grid: {
    display: "grid",
    gap: space.s4,
    gridTemplateColumns: { default: "1fr", [breakpoints.md]: "repeat(3, 1fr)" },
  },
  tile: {
    aspectRatio: "16 / 9",
    borderRadius: radius.xl,
    backgroundColor: `color-mix(in oklab, ${color.muted} 50%, transparent)`,
  },
  canvas: {
    flexGrow: 1,
    borderRadius: radius.xl,
    backgroundColor: `color-mix(in oklab, ${color.muted} 50%, transparent)`,
  },
})

const data = {
  user: { name: "shadcn", email: "m@example.com", avatar: "https://github.com/shadcn.png" },
  teams: [
    { name: "Acme Inc", logo: CardsIcon, plan: "Enterprise" },
    { name: "Acme Corp.", logo: WaveformIcon, plan: "Startup" },
    { name: "Evil Corp.", logo: CommandIcon, plan: "Free" },
  ],
  navMain: [
    {
      title: "Playground",
      url: "#",
      icon: TerminalWindowIcon,
      isActive: true,
      items: [
        { title: "History", url: "#", isActive: true },
        { title: "Starred", url: "#" },
        { title: "Settings", url: "#" },
      ],
    },
    {
      title: "Models",
      url: "#",
      icon: RobotIcon,
      items: [
        { title: "Genesis", url: "#" },
        { title: "Explorer", url: "#" },
        { title: "Quantum", url: "#" },
      ],
    },
    {
      title: "Documentation",
      url: "#",
      icon: BookOpenIcon,
      items: [
        { title: "Introduction", url: "#" },
        { title: "Get Started", url: "#" },
        { title: "Tutorials", url: "#" },
        { title: "Changelog", url: "#" },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: SlidersHorizontalIcon,
      items: [
        { title: "General", url: "#" },
        { title: "Team", url: "#" },
        { title: "Billing", url: "#" },
        { title: "Limits", url: "#" },
      ],
    },
  ],
  projects: [
    { name: "Design Engineering", url: "#", icon: FrameCornersIcon },
    { name: "Sales & Marketing", url: "#", icon: ChartPieIcon },
    { name: "Travel", url: "#", icon: MapTrifoldIcon },
  ],
}

function TeamSwitcher({ teams }: { teams: { name: string; logo: ElementType; plan: string }[] }) {
  const { isMobile } = useSidebar()
  const [activeTeam, setActiveTeam] = useState(teams[0])

  if (!activeTeam) return null

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
            <div {...stylex.props(styles.logo)}>
              <activeTeam.logo />
            </div>
            <div {...stylex.props(styles.lines)}>
              <Text weight="medium" xstyle={sidebarStyles.truncate}>
                {activeTeam.name}
              </Text>
              <Text size="xs" xstyle={sidebarStyles.truncate}>
                {activeTeam.plan}
              </Text>
            </div>
            <CaretUpDownIcon aria-hidden="true" {...stylex.props(styles.trailing)} />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            xstyle={styles.menu}
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel>Teams</DropdownMenuLabel>
              {teams.map((team, index) => (
                <DropdownMenuItem key={team.name} onClick={() => setActiveTeam(team)}>
                  <div {...stylex.props(styles.teamLogo)}>
                    <team.logo />
                  </div>
                  {team.name}
                  <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <div {...stylex.props(styles.teamLogo)}>
                  <PlusIcon aria-hidden="true" />
                </div>
                <Text weight="medium" tone="muted">
                  Add team
                </Text>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: ElementType
    isActive?: boolean
    items?: { title: string; url: string; isActive?: boolean }[]
  }[]
}) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Platform</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <Collapsible key={item.title} defaultOpen={item.isActive}>
            <SidebarMenuItem>
              <CollapsibleTrigger render={<SidebarMenuButton tooltip={item.title} />}>
                {item.icon && <item.icon />}
                <span {...stylex.props(sidebarStyles.truncate)}>{item.title}</span>
                <CaretRightIcon
                  aria-hidden="true"
                  {...stylex.props(collapsibleStyles.chevronInline, styles.trailing)}
                />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {item.items?.map((subItem) => (
                    <SidebarMenuSubItem key={subItem.title}>
                      <SidebarMenuSubButton
                        render={<a href={subItem.url} />}
                        isActive={subItem.isActive}
                      >
                        <span {...stylex.props(sidebarStyles.truncate)}>{subItem.title}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}

function NavProjects({
  projects,
}: {
  projects: { name: string; url: string; icon: ElementType }[]
}) {
  const { isMobile } = useSidebar()

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Projects</SidebarGroupLabel>
      <SidebarMenu>
        {projects.map((item) => (
          <SidebarMenuItem key={item.name}>
            <SidebarMenuButton render={<a href={item.url} />}>
              <item.icon />
              <span {...stylex.props(sidebarStyles.truncate)}>{item.name}</span>
            </SidebarMenuButton>
            <DropdownMenu>
              <DropdownMenuTrigger render={<SidebarMenuAction showOnHover aria-label="More" />}>
                <DotsThreeIcon aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side={isMobile ? "bottom" : "right"}
                align={isMobile ? "end" : "start"}
              >
                <DropdownMenuItem>
                  <FolderIcon aria-hidden="true" {...stylex.props(styles.muted)} />
                  <span>View Project</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <ArrowBendUpRightIcon aria-hidden="true" {...stylex.props(styles.muted)} />
                  <span>Share Project</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <TrashIcon aria-hidden="true" {...stylex.props(styles.muted)} />
                  <span>Delete Project</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        ))}
        <SidebarMenuItem>
          <SidebarMenuButton xstyle={styles.muted}>
            <DotsThreeIcon aria-hidden="true" />
            <span>More</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  )
}

function NavUser({ user }: { user: { name: string; email: string; avatar: string } }) {
  const { isMobile } = useSidebar()

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
            <Avatar>
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div {...stylex.props(styles.lines)}>
              <Text weight="medium" xstyle={sidebarStyles.truncate}>
                {user.name}
              </Text>
              <Text size="xs" xstyle={sidebarStyles.truncate}>
                {user.email}
              </Text>
            </div>
            <CaretUpDownIcon aria-hidden="true" {...stylex.props(styles.trailing)} />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            xstyle={styles.menu}
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel>
                <HStack gap={2} align="center">
                  <Avatar>
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                  <div {...stylex.props(styles.lines)}>
                    <Text weight="medium" xstyle={sidebarStyles.truncate}>
                      {user.name}
                    </Text>
                    <Text size="xs" xstyle={sidebarStyles.truncate}>
                      {user.email}
                    </Text>
                  </div>
                </HStack>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <SparkleIcon aria-hidden="true" />
                Upgrade to Pro
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <SealCheckIcon aria-hidden="true" />
                Account
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CreditCardIcon aria-hidden="true" />
                Billing
              </DropdownMenuItem>
              <DropdownMenuItem>
                <BellIcon aria-hidden="true" />
                Notifications
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <SignOutIcon aria-hidden="true" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

export default function SidebarDemo() {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <TeamSwitcher teams={data.teams} />
        </SidebarHeader>
        <SidebarContent>
          <NavMain items={data.navMain} />
          <NavProjects projects={data.projects} />
        </SidebarContent>
        <SidebarFooter>
          <NavUser user={data.user} />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <HStack render={<header />} gap={2} align="center" paddingInline={4} xstyle={styles.header}>
          <SidebarTrigger />
          <Separator orientation="vertical" xstyle={styles.headerRule} />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem xstyle={visibility.inlineFlexFromMd}>
                <BreadcrumbLink href="#">Build Your Application</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator xstyle={visibility.inlineFlexFromMd} />
              <BreadcrumbItem>
                <BreadcrumbPage>Data Fetching</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </HStack>
        <VStack gap={4} grow paddingInline={4} paddingBlockEnd={4}>
          <div {...stylex.props(styles.grid)}>
            <div {...stylex.props(styles.tile)} />
            <div {...stylex.props(styles.tile)} />
            <div {...stylex.props(styles.tile)} />
          </div>
          <div {...stylex.props(styles.canvas)} />
        </VStack>
      </SidebarInset>
    </SidebarProvider>
  )
}
