import { Fragment, type ReactNode } from "react"
import { createFileRoute, Link } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { CommandIcon } from "@phosphor-icons/react/dist/csr/Command"
import { Kbd, KbdGroup } from "@ui/base/kbd"
import { HStack, VStack } from "@ui/base/stack"
import { states } from "@ui/theme/states"
import { color, duration, ease, radius, space, width } from "@ui/theme/tokens.stylex"
import { CarbonFace } from "@/components/carbon-face"
import { useDocsSearch } from "@/components/docs-search"
import { docsEntrySlug, siteConfig } from "@/config/site"
import { absoluteUrl, homeStructuredData } from "@/lib/page-head"
import { a11y } from "@/styles/a11y"

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: siteConfig.title },
      { property: "og:title", content: siteConfig.title },
      { name: "twitter:title", content: siteConfig.title },
      { "script:ld+json": homeStructuredData },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/") }],
  }),
  component: Home,
})

const MARK_SIZE = "10rem"

const styles = stylex.create({
  page: { minHeight: "100svh", paddingInline: space.s6 },
  above: { flexGrow: 2 },
  below: { flexGrow: 3 },
  block: { marginInline: "auto", width: "100%", maxWidth: width.md, paddingBlock: space.s12 },
  mark: { width: MARK_SIZE, height: MARK_SIZE },
  search: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.s2,
    borderRadius: radius.sm,
    color: color.mutedForeground,
    cursor: "pointer",
  },
  lede: { color: color.mutedForeground, marginBlockStart: space.s8, textWrap: "pretty" },
  name: { color: color.foreground, fontWeight: 600 },
  facts: {
    display: "grid",
    gridTemplateColumns: "6rem 1fr",
    columnGap: space.s4,
    rowGap: space.s2,
    marginBlockStart: space.s10,
  },
  term: { color: color.mutedForeground },
  value: { color: color.foreground, textWrap: "pretty" },
  nav: { marginBlockStart: space.s10 },
  link: {
    color: color.foreground,
    textDecorationLine: "underline",
    textDecorationColor: {
      default: `color-mix(in oklab, ${color.mutedForeground} 50%, transparent)`,
      ":hover": color.foreground,
    },
    textUnderlineOffset: "4px",
    transitionProperty: "color, text-decoration-color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
})

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...stylex.props(styles.link)}>
      {children}
    </a>
  )
}

const facts: { term: string; value: ReactNode }[] = [
  { term: "primitives", value: <External href="https://base-ui.com/">base-ui</External> },
  {
    term: "styling",
    value: (
      <>
        <External href="https://stylexjs.com/">stylex</External>, compiled to atomic css
      </>
    ),
  },
  { term: "tokens", value: "oklch, as light-dark() pairs" },
  { term: "install", value: "shadcn cli, or copy the source" },
]

function Search() {
  const search = useDocsSearch()
  return (
    <>
      <button
        type="button"
        aria-label="Search docs"
        aria-keyshortcuts="Meta+K Control+K /"
        onClick={search.show}
        onPointerEnter={search.preload}
        onFocus={search.preload}
        {...stylex.props(styles.search, states.focusRing)}
      >
        <KbdGroup aria-hidden>
          <Kbd>{search.modifier === "⌘" ? <CommandIcon aria-hidden /> : search.modifier}</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
        <span aria-hidden>or</span>
        <Kbd aria-hidden>/</Kbd>
      </button>
      {search.palette}
    </>
  )
}

function Home() {
  return (
    <VStack render={<main />} xstyle={styles.page}>
      <div {...stylex.props(styles.above)} />
      <div {...stylex.props(styles.block)}>
        <h1 {...stylex.props(a11y.srOnly)}>carbon</h1>

        <CarbonFace xstyle={styles.mark} delay={1500} interactive />

        <p {...stylex.props(styles.lede)}>
          <strong {...stylex.props(styles.name)}>carbon</strong> is an opinionated design system for
          react
        </p>

        <dl {...stylex.props(styles.facts)}>
          {facts.map(({ term, value }) => (
            <Fragment key={term}>
              <dt {...stylex.props(styles.term)}>{term}</dt>
              <dd {...stylex.props(styles.value)}>{value}</dd>
            </Fragment>
          ))}
          <dt {...stylex.props(styles.term)}>search</dt>
          <dd {...stylex.props(styles.value)}>
            <Search />
          </dd>
        </dl>

        <HStack render={<nav />} align="center" gap={5} wrap="wrap" xstyle={styles.nav}>
          <Link to="/docs/$" params={{ _splat: docsEntrySlug }} {...stylex.props(styles.link)}>
            docs
          </Link>
          <Link to="/changelog" {...stylex.props(styles.link)}>
            changelog
          </Link>
          <External href={siteConfig.socials.github}>github</External>
          <External href={siteConfig.socials.x}>x</External>
        </HStack>
      </div>
      <div {...stylex.props(styles.below)} />
    </VStack>
  )
}
