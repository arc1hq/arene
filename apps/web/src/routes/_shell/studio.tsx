import {
  Fragment,
  useDeferredValue,
  useMemo,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type MouseEvent,
} from "react"
import { flushSync } from "react-dom"
import { createFileRoute } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { MoonIcon } from "@phosphor-icons/react/dist/csr/Moon"
import { SunIcon } from "@phosphor-icons/react/dist/csr/Sun"
import { Button } from "@ui/base/button"
import { CodeBlock, Pre } from "@ui/base/code-block"
import { Heading } from "@ui/base/heading"
import { VStack } from "@ui/base/stack"
import { color, leading, radius, shadow, space, text, width } from "@ui/theme/tokens.stylex"
import { InlineCode } from "@/components/inline-code"
import { defaultDraft, Inspector } from "@/components/studio/inspector"
import { useTheme } from "@/components/theme-provider"
import { pageHead } from "@/lib/page-head"
import { anchorPoint, layersFor, toggleSource, usesPointer } from "@/lib/theme-effects"
import { pointOf } from "@/lib/theme-effects/point"
import { isDark, runThemeTransition } from "@/lib/theme-effects/run"
import { loadHighlighter, useHighlighter } from "@/lib/use-highlighter"

const description =
  "Animate the switch between light and dark with a view transition. Pick an effect, tune it, try it on this page, then copy the code."

const styles = stylex.create({
  page: { maxWidth: "60rem", marginInline: "auto" },
  header: { marginBlockEnd: space.s10 },
  description: {
    maxInlineSize: "30.25em",
    marginBlockStart: space.s3,
    color: color.mutedForeground,
    fontSize: text.base,
    lineHeight: leading.base,
    textWrap: "pretty",
  },
  frame: {
    display: "grid",
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      "@media (min-width: 64rem)": `minmax(0, 1fr) ${width.xs}`,
    },
    borderRadius: radius.xl,
    padding: space.s1,
    backgroundColor: color.tray,
  },
  stage: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: space.s3,
    minHeight: { default: "16rem", "@media (min-width: 64rem)": "24rem" },
    padding: space.s8,
    borderRadius: radius.lg,
    backgroundColor: color.card,
    boxShadow: shadow.raised,
  },
  hint: {
    color: color.mutedForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    textAlign: "center",
    textWrap: "balance",
    userSelect: "none",
  },
  section: { marginBlockStart: space.s16 },
  note: {
    color: color.mutedForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    textWrap: "balance",
  },
})

export const Route = createFileRoute("/_shell/studio")({
  head: () =>
    pageHead({
      title: "Theme toggle",
      description,
      path: "/studio",
      image: {
        path: "/og-studio.png",
        alt: "Theme toggle: a dark circle spreading across a light page from where you click",
      },
    }),
  loader: async () => {
    const [highlight, lib] = await Promise.all([loadHighlighter(), import("@/lib/theme-effects")])
    const { ts, css } = lib.toggleSource(lib.defaultStudio)
    return [
      { source: ts, ...highlight(ts, "typescript") },
      { source: css, ...highlight(css, "css") },
    ]
  },
  component: Studio,
})

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ["class"] })
  const media = matchMedia("(prefers-color-scheme: dark)")
  media.addEventListener("change", onChange)
  return () => {
    observer.disconnect()
    media.removeEventListener("change", onChange)
  }
}

function Studio() {
  const { setTheme } = useTheme()
  const dark = useSyncExternalStore(subscribe, isDark, () => false)
  const [draft, setDraft] = useState(defaultDraft)
  const shown = useDeferredValue(draft)
  const source = useMemo(() => toggleSource(shown), [shown])
  const highlight = useHighlighter()
  const prerendered = Route.useLoaderData()
  const pointer = usesPointer(draft)

  const toggle = (event: MouseEvent) => {
    const size = { width: innerWidth, height: innerHeight }
    const from = draft.origin === "pointer" ? pointOf(event) : anchorPoint(draft.origin, size)
    const next = isDark() ? "light" : "dark"
    runThemeTransition(layersFor(draft, size, from), draft.timing, next === "dark", () =>
      flushSync(() => setTheme(next)),
    )
  }

  return (
    <div {...stylex.props(styles.page)}>
      <header {...stylex.props(styles.header)}>
        <Heading level={1} size="xl3">
          Theme toggle
        </Heading>
        <p {...stylex.props(styles.description)}>{description}</p>
      </header>

      <div {...stylex.props(styles.frame)}>
        <div
          role="presentation"
          onClick={pointer ? toggle : undefined}
          {...stylex.props(styles.stage)}
        >
          <Button
            variant="outline"
            onClick={(event) => {
              event.stopPropagation()
              toggle(event)
            }}
          >
            {dark ? <SunIcon aria-hidden /> : <MoonIcon aria-hidden />}
            {dark ? "Switch to light" : "Switch to dark"}
          </Button>
          {pointer && <span {...stylex.props(styles.hint)}>or click anywhere in this card</span>}
        </div>

        <Inspector draft={draft} update={setDraft} />
      </div>

      <VStack gap={4} xstyle={styles.section}>
        <VStack gap={2}>
          <Heading level={2} size="lg">
            Code
          </Heading>
          <p {...stylex.props(styles.note)}>
            Pass <InlineCode>toggleTheme</InlineCode> to your toggle&apos;s{" "}
            <InlineCode>onClick</InlineCode>. It is the same code this page runs. The CSS turns off
            the default cross-fade so the animation runs alone.
          </p>
        </VStack>
        <Source
          title="theme-toggle.ts"
          lang="typescript"
          source={source.ts}
          highlight={highlight}
          prerendered={prerendered}
        />
        <Source
          title="styles.css"
          lang="css"
          source={source.css}
          highlight={highlight}
          prerendered={prerendered}
        />
      </VStack>
    </div>
  )
}

type Highlight = NonNullable<ReturnType<typeof useHighlighter>>

function Source({
  title,
  lang,
  source,
  highlight,
  prerendered,
}: {
  title: string
  lang: "typescript" | "css"
  source: string
  highlight: Highlight | undefined
  prerendered: { source: string; html: string; style: Record<string, string> }[]
}) {
  const highlighted = useMemo(() => {
    const result = prerendered.find((entry) => entry.source === source) ?? highlight?.(source, lang)
    return result && { style: result.style as CSSProperties, inner: { __html: result.html } }
  }, [highlight, source, lang, prerendered])

  return (
    <CodeBlock title={title} className="highlights" style={highlighted?.style}>
      <Pre>
        {highlighted ? (
          <code key="highlighted" dangerouslySetInnerHTML={highlighted.inner} />
        ) : (
          <code key="plain">
            {source.split("\n").map((line, i) => (
              <Fragment key={i}>
                {i > 0 && "\n"}
                <span className="line">{line}</span>
              </Fragment>
            ))}
          </code>
        )}
      </Pre>
    </CodeBlock>
  )
}
