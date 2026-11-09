import { Link, useRouterState } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { color, duration, ease, leading, radius, space, text } from "@ui/theme/tokens.stylex"
import { activeNavItem, navItems, type NavItem } from "@/config/site"

const styles = stylex.create({
  link: {
    borderRadius: radius.md,
    paddingInline: space.s2,
    paddingBlock: space.s1,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 500,
    color: { default: color.mutedForeground, ":hover": color.foreground },
    transitionProperty: "color, background-color, border-color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  active: { color: color.foreground },
})

export function NavItems() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const active = activeNavItem(pathname)

  const linkProps = (item: NavItem) => stylex.props(styles.link, item === active && styles.active)

  return navItems.map((item) =>
    item.splat ? (
      <Link key={item.label} to="/docs/$" params={{ _splat: item.splat }} {...linkProps(item)}>
        {item.label}
      </Link>
    ) : (
      <Link key={item.label} to={item.to ?? "/docs"} {...linkProps(item)}>
        {item.label}
      </Link>
    ),
  )
}
