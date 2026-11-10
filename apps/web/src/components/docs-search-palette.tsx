import { Fragment, useEffect, useMemo, useState, type ComponentType } from "react"
import { useNavigate, useRouterState } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"
import { CopyIcon } from "@phosphor-icons/react/dist/csr/Copy"
import { SunHorizonIcon } from "@phosphor-icons/react/dist/csr/SunHorizon"
import type { IconProps } from "@phosphor-icons/react"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@ui/base/command"
import { DialogClose } from "@ui/base/dialog"
import { InputGroupAddon, InputGroupButton } from "@ui/base/input-group"
import { toast } from "@ui/base/toast"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, leading, space, text } from "@ui/theme/tokens.stylex"
import GitHubIcon from "@icons/GitHubIcon"
import { useTheme } from "@/components/theme-provider"
import { docMarkdownPath, siteConfig } from "@/config/site"
import { fetchText, writeClipboard } from "@/lib/clipboard"
import { docGroups, type DocMeta } from "@/lib/docs"
import { searchIndexPath, type SearchIndex } from "@/lib/search-index"
import { recentSlugs } from "@/lib/search-recent"

const styles = stylex.create({
  dialog: { maxWidth: { default: "none", [breakpoints.md]: "32rem" } },
  cancel: { display: { default: "flex", [breakpoints.md]: "none" } },
  text: {
    display: "flex",
    flexDirection: { default: "column", [breakpoints.md]: "row" },
    alignItems: { default: "stretch", [breakpoints.md]: "baseline" },
    columnGap: space.s2,
    minWidth: 0,
  },
  title: { flexShrink: 0 },
  detail: {
    minWidth: 0,
    fontSize: text.xs,
    lineHeight: leading.xs,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    color: color.mutedForeground,
  },
  crumb: { flexShrink: 0, color: color.mutedForeground },
  crumbIcon: { flexShrink: 0, width: space.s3, height: space.s3, color: color.mutedForeground },
  heading: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  glyph: { flexShrink: 0, color: color.mutedForeground },
})

const LIMIT = { pages: 6, headings: 8 }

type Icon = ComponentType<IconProps>

type Entry = {
  value: string
  icon?: Icon
  label: string
  detail?: string
  crumb?: string
  run: () => void
}

type Group = { value: string; items: Entry[] }

let indexRequest: Promise<SearchIndex> | undefined
export function loadIndex() {
  indexRequest ??= fetch(searchIndexPath)
    .then((response) => {
      if (!response.ok) throw new Error(`${response.status} ${searchIndexPath}`)
      return response.json() as Promise<SearchIndex>
    })
    .catch((error: unknown) => {
      indexRequest = undefined
      throw error
    })
  return indexRequest
}

type Query = { phrase: string; terms: string[] }

function parseQuery(input: string): Query {
  const phrase = input.trim().toLowerCase().replace(/\s+/g, " ")
  return { phrase, terms: phrase ? phrase.split(" ") : [] }
}

function rank(value: string, { phrase, terms }: Query) {
  const haystack = value.toLowerCase()
  if (haystack === phrase) return 0
  if (haystack.startsWith(phrase)) return 1
  const at = haystack.indexOf(phrase)
  if (at > 0 && /[\s\-/(]/.test(haystack.charAt(at - 1))) return 2
  if (at !== -1) return 3
  if (terms.every((term) => haystack.includes(term))) return 4
  return undefined
}

function containsAll(value: string, { terms }: Query) {
  const haystack = value.toLowerCase()
  return terms.every((term) => haystack.includes(term))
}

function best<T>(items: T[], score: (item: T) => number | undefined, limit: number) {
  return items
    .map((item, index) => ({ item, index, score: score(item) }))
    .filter(
      (entry): entry is { item: T; index: number; score: number } => entry.score !== undefined,
    )
    .sort((a, b) => a.score - b.score || a.index - b.index)
    .slice(0, limit)
    .map((entry) => entry.item)
}

type Heading = { doc: DocMeta; id: string; title: string; depth: number }

const groups = docGroups()
const readingOrder = groups.flatMap((group) => group.items)
const docsBySlug = new Map(readingOrder.map((doc) => [doc.slug, doc]))

function prefersDark() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
}

type SearchPaletteProps = { open: boolean; onOpenChange: (open: boolean) => void }

export default function SearchPalette({ open, onOpenChange }: SearchPaletteProps) {
  const navigate = useNavigate()
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const { theme, setTheme } = useTheme()
  const [input, setInput] = useState("")
  const [index, setIndex] = useState<SearchIndex>()
  const [recent, setRecent] = useState<string[]>([])

  useEffect(() => {
    if (!open) return
    setRecent(recentSlugs())
    if (!index) loadIndex().then(setIndex, () => {})
  }, [open, index])

  const headings = useMemo<Heading[]>(() => {
    const bySlug = new Map((index ?? []).map((page) => [page.slug, page.headings]))
    return readingOrder.flatMap((doc) =>
      (bySlug.get(doc.slug) ?? []).map((heading) => ({ doc, ...heading })),
    )
  }, [index])

  const currentDoc = pathname.startsWith("/docs/")
    ? docsBySlug.get(pathname.slice("/docs/".length).replace(/\/$/, ""))
    : undefined
  const dark = theme === "dark" || (theme === "system" && prefersDark())

  const results = useMemo(() => {
    const query = parseQuery(input)
    const searching = query.terms.length > 0

    const pageEntry = (doc: DocMeta, key = "page"): Entry => ({
      value: `${key}:${doc.slug}`,
      label: doc.title,
      detail: doc.description,
      run: () => navigate({ to: "/docs/$", params: { _splat: doc.slug } }),
    })

    const pageScore = (doc: DocMeta) =>
      rank(doc.title, query) ??
      (containsAll(`${doc.title} ${doc.description}`, query) ? 5 : undefined)

    const pageGroups: Group[] = groups.map((group) => ({
      value: group.label,
      items: (searching ? best(group.items, pageScore, LIMIT.pages) : group.items).map((doc) =>
        pageEntry(doc),
      ),
    }))

    const headingScore = (heading: Heading) => {
      const own = rank(heading.title, query)
      if (own !== undefined) return own * 2 + (heading.depth - 2)
      const title = heading.title.toLowerCase()
      const rest = query.terms.filter((term) => !title.includes(term))
      if (rest.length === query.terms.length) return undefined
      const page = rank(heading.doc.title, parseQuery(rest.join(" ")))
      return page === undefined ? undefined : 10 + page
    }
    const headingGroup: Group = {
      value: "Headings",
      items: searching
        ? best(headings, headingScore, LIMIT.headings).map((heading) => ({
            value: `heading:${heading.doc.slug}#${heading.id}`,
            crumb: heading.doc.title,
            label: heading.title,
            run: () =>
              navigate({ to: "/docs/$", params: { _splat: heading.doc.slug }, hash: heading.id }),
          }))
        : [],
    }

    const recentGroup: Group = {
      value: "Recent",
      items: searching
        ? []
        : recent.flatMap((slug) => {
            const doc = docsBySlug.get(slug)
            return doc && doc !== currentDoc ? [pageEntry(doc, "recent")] : []
          }),
    }

    const actions: (Entry & { keywords: string })[] = [
      {
        value: "action:theme",
        icon: SunHorizonIcon,
        label: dark ? "Switch to light theme" : "Switch to dark theme",
        keywords: "theme dark light mode appearance color scheme",
        run: () => setTheme(dark ? "light" : "dark"),
      },
      ...(currentDoc
        ? [
            {
              value: "action:copy",
              icon: CopyIcon,
              label: "Copy page as Markdown",
              keywords: "copy markdown md page llm clipboard",
              run: () => {
                writeClipboard(fetchText(docMarkdownPath(currentDoc.slug))).then(
                  () => toast.add({ description: "Copied the page as Markdown." }),
                  () => toast.add({ type: "error", description: "Couldn't copy the page." }),
                )
              },
            },
          ]
        : []),
      {
        value: "action:github",
        icon: GitHubIcon,
        label: "Open GitHub",
        keywords: "github source code repository",
        run: () => window.open(siteConfig.socials.github, "_blank", "noopener,noreferrer"),
      },
    ]
    const actionGroup: Group = {
      value: "Actions",
      items: searching
        ? best(actions, (action) => rank(`${action.label} ${action.keywords}`, query), 99)
        : actions,
    }

    return [recentGroup, ...pageGroups, headingGroup, actionGroup].filter(
      (group) => group.items.length > 0,
    )
  }, [input, headings, recent, currentDoc, dark, navigate, setTheme])

  const onOpenChangeWithReset = (next: boolean) => {
    if (!next) setInput("")
    onOpenChange(next)
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChangeWithReset}
      title="Search docs"
      description="Search pages, headings, posts and actions."
      xstyle={styles.dialog}
    >
      <Command
        items={results}
        filter={null}
        value={input}
        onValueChange={setInput}
        itemToStringValue={(entry: Entry) => entry.label}
      >
        <CommandInput placeholder="Search docs…" aria-label="Search docs">
          <InputGroupAddon align="inline-end" xstyle={styles.cancel}>
            <DialogClose render={<InputGroupButton size="sm" />}>Cancel</DialogClose>
          </InputGroupAddon>
        </CommandInput>
        <CommandEmpty>No results for “{input.trim()}”.</CommandEmpty>
        <CommandList>
          {(group: Group, groupIndex: number) => (
            <Fragment key={group.value}>
              {groupIndex > 0 && <CommandSeparator />}
              <CommandGroup heading={group.value} items={group.items}>
                {(entry: Entry) => (
                  <CommandItem
                    key={entry.value}
                    value={entry}
                    onClick={() => {
                      onOpenChangeWithReset(false)
                      entry.run()
                    }}
                  >
                    {entry.icon && <entry.icon {...stylex.props(styles.glyph)} />}
                    {entry.crumb && (
                      <>
                        <span {...stylex.props(styles.crumb)}>{entry.crumb}</span>
                        <CaretRightIcon aria-hidden {...stylex.props(styles.crumbIcon)} />
                      </>
                    )}
                    {entry.detail ? (
                      <span {...stylex.props(styles.text)}>
                        <span {...stylex.props(styles.title)}>{entry.label}</span>
                        <span {...stylex.props(styles.detail)}>{entry.detail}</span>
                      </span>
                    ) : (
                      <span {...stylex.props(entry.crumb ? styles.heading : styles.title)}>
                        {entry.label}
                      </span>
                    )}
                  </CommandItem>
                )}
              </CommandGroup>
            </Fragment>
          )}
        </CommandList>
      </Command>
    </CommandDialog>
  )
}
