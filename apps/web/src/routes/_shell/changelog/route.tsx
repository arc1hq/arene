import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { Heading } from "@ui/base/heading"
import { HStack } from "@ui/base/stack"
import { color, duration, ease, leading, radius, space, text } from "@ui/theme/tokens.stylex"
import { pageHead } from "@/lib/page-head"

const description = "New components, changes and fixes in carbon, newest first."

const prototypes = [
  { to: "/changelog", label: "Timeline" },
  { to: "/changelog/feed", label: "Feed" },
  { to: "/changelog/ledger", label: "Ledger" },
] as const

const styles = stylex.create({
  header: { marginBlockEnd: space.s16 },
  description: {
    maxInlineSize: "30.25em",
    color: color.mutedForeground,
    marginBlockStart: space.s3,
    fontSize: text.base,
    lineHeight: leading.base,
    textWrap: "pretty",
  },
  switcher: {
    marginBlockEnd: space.s6,
    paddingBlock: space.s2,
    paddingInline: space.s3,
    borderRadius: radius.lg,
    backgroundColor: color.tray,
  },
  switcherLabel: {
    color: color.mutedForeground,
    marginInlineEnd: space.s2,
    fontSize: text.xs,
    lineHeight: leading.xs,
    fontWeight: 500,
  },
  link: {
    borderRadius: radius.md,
    paddingInline: space.s2,
    paddingBlock: space.s1,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 500,
    color: { default: color.mutedForeground, ":hover": color.foreground },
    transitionProperty: "color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  active: { color: color.foreground },
})

export const Route = createFileRoute("/_shell/changelog")({
  head: () => pageHead({ title: "Changelog", description, path: "/changelog" }),
  component: ChangelogLayout,
})

function ChangelogLayout() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  return (
    <div>
      <HStack align="center" wrap="wrap" gap={1} xstyle={styles.switcher}>
        <span {...stylex.props(styles.switcherLabel)}>Prototype</span>
        {prototypes.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            {...stylex.props(styles.link, pathname === item.to && styles.active)}
          >
            {item.label}
          </Link>
        ))}
      </HStack>

      <header {...stylex.props(styles.header)}>
        <Heading level={1} size="xl3">
          Changelog
        </Heading>
        <p {...stylex.props(styles.description)}>{description}</p>
      </header>

      <Outlet />
    </div>
  )
}
