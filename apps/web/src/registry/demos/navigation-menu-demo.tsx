import { visibility } from "@ui/theme/visibility"
import type { ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { WarningCircleIcon } from "@phosphor-icons/react/dist/csr/WarningCircle"
import { CheckCircleIcon } from "@phosphor-icons/react/dist/csr/CheckCircle"
import { CircleDashedIcon } from "@phosphor-icons/react/dist/csr/CircleDashed"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuStyles,
} from "@ui/base/navigation-menu"
import { VStack } from "@ui/base/stack"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  list: { width: "24rem" },
  grid: {
    display: "grid",
    gap: space.s2,
    width: { default: "25rem", [breakpoints.md]: "31.25rem", [breakpoints.lg]: "37.5rem" },
    gridTemplateColumns: { default: "1fr", [breakpoints.md]: "repeat(2, 1fr)" },
  },
  narrow: { width: "12.5rem" },
  title: { fontWeight: 500, lineHeight: 1 },
  description: {
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    color: color.mutedForeground,
  },
})

const components: { title: string; href: string; description: string }[] = [
  {
    title: "Alert Dialog",
    href: "/docs/components/alert-dialog",
    description: "Asks the user to confirm or cancel an action before it runs.",
  },
  {
    title: "Hover Card",
    href: "/docs/components/hover-card",
    description: "Previews the page behind a link while the pointer rests on it.",
  },
  {
    title: "Progress",
    href: "/docs/components/progress",
    description: "Shows how much of a task is done, as a bar that fills from the start.",
  },
  {
    title: "Scroll Area",
    href: "/docs/components/scroll-area",
    description: "A scrolling region with a scrollbar that looks the same in every browser.",
  },
  {
    title: "Tabs",
    href: "/docs/components/tabs",
    description: "Switches between panels of content that share one place on the page.",
  },
  {
    title: "Tooltip",
    href: "/docs/components/tooltip",
    description: "A short label that appears beside an element on hover or keyboard focus.",
  },
]

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Guides</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul {...stylex.props(styles.list)}>
              <ListItem href="/docs/installation" title="Installation">
                Add the theme, the tokens and the StyleX compiler to a Vite app.
              </ListItem>
              <ListItem href="/docs/styling" title="Styling">
                Override a component through xstyle and retheme it through tokens.
              </ListItem>
              <ListItem href="/docs/components/stack" title="Stack">
                Direction, gap, padding and alignment on one closed scale.
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem xstyle={visibility.flexFromMd}>
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul {...stylex.props(styles.grid)}>
              {components.map((component) => (
                <ListItem key={component.title} title={component.title} href={component.href}>
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Status</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul {...stylex.props(styles.narrow)}>
              <li>
                <NavigationMenuLink href="#">
                  <WarningCircleIcon aria-hidden="true" />
                  Needs review
                </NavigationMenuLink>
                <NavigationMenuLink href="#">
                  <CircleDashedIcon aria-hidden="true" />
                  Draft
                </NavigationMenuLink>
                <NavigationMenuLink href="#">
                  <CheckCircleIcon aria-hidden="true" />
                  Shipped
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs/installation" xstyle={navigationMenuStyles.trigger}>
            Docs
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function ListItem({ title, children, href }: { title: string; children: ReactNode; href: string }) {
  return (
    <li>
      <NavigationMenuLink href={href}>
        <VStack gap={1}>
          <span {...stylex.props(styles.title)}>{title}</span>
          <span {...stylex.props(styles.description)}>{children}</span>
        </VStack>
      </NavigationMenuLink>
    </li>
  )
}
