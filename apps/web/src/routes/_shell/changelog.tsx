import { createFileRoute, Link } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { Heading } from "@ui/base/heading"
import { VStack } from "@ui/base/stack"
import {
  color,
  duration,
  ease,
  leading,
  radius,
  shadow,
  space,
  text,
} from "@ui/theme/tokens.stylex"
import { InlineCode } from "@/components/inline-code"
import { changelogFeedPath, siteConfig } from "@/config/site"
import {
  changeKinds,
  formatReleaseDate,
  releaseShotPath,
  releases,
  type Change,
  type Release,
} from "@/lib/changelog"
import { pageHead } from "@/lib/page-head"
import { shell } from "@/styles/tokens.stylex"

const description = "New components, changes and fixes in arene, newest first."

const wide = "@container (min-width: 48rem)"

const styles = stylex.create({
  page: {
    maxWidth: "64rem",
    marginInline: "auto",
    display: "grid",
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [wide]: "minmax(7rem, 1fr) minmax(0, 42rem) minmax(0, 1fr)",
    },
    columnGap: space.s8,
  },
  header: {
    gridColumn: { default: "1", [wide]: "2" },
    marginBlockEnd: space.s16,
  },
  description: {
    maxInlineSize: "30.25em",
    color: color.mutedForeground,
    marginBlockStart: space.s3,
    fontSize: text.base,
    lineHeight: leading.base,
    textWrap: "pretty",
  },
  timeline: {
    gridColumnStart: "1",
    gridColumnEnd: "-1",
    display: "grid",
    gridTemplateColumns: "subgrid",
    rowGap: { default: space.s16, [wide]: space.s24 },
  },
  release: {
    gridColumnStart: "1",
    gridColumnEnd: "-1",
    display: "grid",
    gridTemplateColumns: "subgrid",
    rowGap: space.s4,
    scrollMarginTop: `calc(${shell.headerHeight} + ${space.s6})`,
  },
  gutter: { minWidth: 0 },
  stamp: {
    position: { default: "static", [wide]: "sticky" },
    top: `calc(${shell.headerHeight} + ${space.s8})`,
    display: "flex",
    flexDirection: { default: "row", [wide]: "column" },
    alignItems: { default: "baseline", [wide]: "flex-start" },
    columnGap: space.s3,
    rowGap: space.s1,
    paddingBlockStart: { default: 0, [wide]: space.s1_5 },
  },
  date: {
    color: color.foreground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
  },
  count: {
    color: color.mutedForeground,
    fontSize: text.xs,
    lineHeight: leading.xs,
    fontVariantNumeric: "tabular-nums",
  },
  body: { minWidth: 0, gridColumn: { default: "1", [wide]: "2" } },
  summary: {
    maxInlineSize: "36em",
    color: color.mutedForeground,
    fontSize: text.base,
    lineHeight: leading.base,
    textWrap: "pretty",
  },
  frame: {
    "--changelog-frame-radius": radius.xl2,
    "--changelog-frame-inset": space.s1_5,
    padding: "var(--changelog-frame-inset)",
    borderRadius: "var(--changelog-frame-radius)",
    backgroundColor: color.tray,
  },
  panel: {
    overflow: "hidden",
    borderRadius: "calc(var(--changelog-frame-radius) - var(--changelog-frame-inset))",
    backgroundColor: color.card,
    boxShadow: shadow.raised,
  },
  shot: { width: "100%", height: "auto" },
  changes: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr)", [wide]: "5rem minmax(0, 1fr)" },
    columnGap: space.s6,
    rowGap: { default: space.s2, [wide]: space.s6 },
  },
  group: { display: "contents" },
  kind: {
    color: color.mutedForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    rowGap: space.s2,
    marginBlockEnd: { default: space.s4, [wide]: 0 },
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
  migration: {
    marginBlockStart: space.s1,
    color: color.mutedForeground,
  },
  link: {
    color: color.foreground,
    textDecorationLine: "underline",
    textDecorationColor: {
      default: color.transparent,
      ":hover": `color-mix(in oklab, ${color.foreground} 60%, transparent)`,
    },
    textUnderlineOffset: "4px",
    transitionProperty: "text-decoration-color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
})

export const Route = createFileRoute("/_shell/changelog")({
  head: () => {
    const head = pageHead({ title: "Changelog", description, path: "/changelog" })
    const feed = {
      rel: "alternate",
      type: "application/atom+xml",
      href: changelogFeedPath,
      title: `${siteConfig.name} changelog`,
    }
    return { ...head, links: [...head.links, feed] }
  },
  component: Changelog,
})

function Changelog() {
  return (
    <div {...stylex.props(styles.page)}>
      <header {...stylex.props(styles.header)}>
        <Heading level={1} size="xl3">
          Changelog
        </Heading>
        <p {...stylex.props(styles.description)}>{description}</p>
      </header>

      <div {...stylex.props(styles.timeline)}>
        {releases.map((release, index) => (
          <ReleaseEntry key={release.id} release={release} eager={index === 0} />
        ))}
      </div>
    </div>
  )
}

function ReleaseEntry({ release, eager }: { release: Release; eager: boolean }) {
  const { shot } = release
  const count = release.changes.length

  return (
    <section id={release.id} {...stylex.props(styles.release)}>
      <div {...stylex.props(styles.gutter)}>
        <div {...stylex.props(styles.stamp)}>
          <time dateTime={release.date} {...stylex.props(styles.date)}>
            {formatReleaseDate(release.date)}
          </time>
          <span {...stylex.props(styles.count)}>
            {count} {count === 1 ? "change" : "changes"}
          </span>
        </div>
      </div>

      <VStack gap={8} xstyle={styles.body}>
        <VStack gap={3}>
          <Heading level={2} size="xl2">
            {release.title}
          </Heading>
          <p {...stylex.props(styles.summary)}>{release.summary}</p>
        </VStack>

        {shot && (
          <figure {...stylex.props(styles.frame)}>
            <div {...stylex.props(styles.panel)}>
              {(["light", "dark"] as const).map((scheme) => (
                <img
                  key={scheme}
                  src={releaseShotPath(release.id, scheme)}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading={eager ? "eager" : "lazy"}
                  decoding="async"
                  data-scheme-image={scheme}
                  {...stylex.props(styles.shot)}
                />
              ))}
            </div>
          </figure>
        )}

        <dl {...stylex.props(styles.changes)}>
          {changeKinds.map(({ value, label }) => {
            const changes = release.changes.filter((change) => change.kind === value)
            if (changes.length === 0) return null
            return (
              <div key={value} {...stylex.props(styles.group)}>
                <dt {...stylex.props(styles.kind)}>{label}</dt>
                <dd>
                  <ul {...stylex.props(styles.list)}>
                    {changes.map((change) => (
                      <li key={change.text}>
                        <ChangeText change={change} />
                        {change.kind === "breaking" && (
                          <p {...stylex.props(styles.migration)}>
                            <Markup text={change.migration} />
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )
          })}
        </dl>
      </VStack>
    </section>
  )
}

function Markup({ text }: { text: string }) {
  return text
    .split("`")
    .map((part, index) => (index % 2 === 1 ? <InlineCode key={index}>{part}</InlineCode> : part))
}

function ChangeText({ change }: { change: Change }) {
  if (change.page) {
    return (
      <Link to={change.page} {...stylex.props(styles.link)}>
        <Markup text={change.text} />
      </Link>
    )
  }
  if (!change.doc) return <Markup text={change.text} />
  return (
    <Link to="/docs/$" params={{ _splat: change.doc }} {...stylex.props(styles.link)}>
      <Markup text={change.text} />
    </Link>
  )
}
