import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuStyles,
} from "@ui/base/navigation-menu"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./navigation-menu.controls"

export default function NavigationMenuPlayground({
  orientation,
  side,
  align,
  disabled,
}: PlaygroundValues<typeof controls>) {
  return (
    <NavigationMenu
      orientation={orientation}
      side={orientation === "horizontal" ? side : undefined}
      align={align}
    >
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Guides</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/docs/installation">Installation</NavigationMenuLink>
            <NavigationMenuLink href="/docs/styling">Styling</NavigationMenuLink>
            <NavigationMenuLink href="/docs/theming">Theming</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger disabled={disabled}>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/docs/components/tabs">Tabs</NavigationMenuLink>
            <NavigationMenuLink href="/docs/components/tooltip">Tooltip</NavigationMenuLink>
            <NavigationMenuLink href="/docs/components/progress">Progress</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/changelog" xstyle={navigationMenuStyles.trigger}>
            Changelog
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
