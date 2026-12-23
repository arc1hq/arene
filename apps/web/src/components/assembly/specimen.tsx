import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { clsx } from "clsx"
import { ArrowDownIcon } from "@phosphor-icons/react/dist/csr/ArrowDown"
import { ArrowUpIcon } from "@phosphor-icons/react/dist/csr/ArrowUp"
import { CaretUpDownIcon } from "@phosphor-icons/react/dist/csr/CaretUpDown"
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass"
import { Button } from "@ui/base/button"
import { Checkbox } from "@ui/base/checkbox"
import { Input } from "@ui/base/input"
import { InputGroup, InputGroupAddon } from "@ui/base/input-group"
import { color, font, leading, radius, shadow, space, text, width } from "@ui/theme/tokens.stylex"
import { visibility } from "@ui/theme/visibility"
import { commits, type Commit } from "./commits"
import { attr, type StepId, type TargetId } from "./contract"

const SETTLE = "420ms"
const SETTLE_EASE =
  "linear(0, 0.034, 0.122, 0.245, 0.383, 0.519, 0.643, 0.749, 0.833, 0.897, 0.943, 0.973, 0.99, 1)"

const SHEET_WIDTH = "37.5rem"
const ROWS_SHOWN = 5
const ROW_HEIGHT = space.s10
const HEAD_HEIGHT = space.s8
const ROW_WIDTH = `calc(${SHEET_WIDTH} - 2 * ${space.s1} - 2px)`
const BOX_HEIGHT = `calc(2 * ${space.s1} + 2px + ${HEAD_HEIGHT} + ${ROWS_SHOWN} * ${ROW_HEIGHT})`
const SHEET_HEIGHT = `calc(${space.s8} + ${space.s4} + ${BOX_HEIGHT})`
const PANEL_RADIUS = `calc(${radius.xl} - ${space.s1} - 1px)`
const ADDED_WIDTH = "3.25rem"

const rawSerif = '"Times New Roman", Times, serif'
const rawSystem = "system-ui, sans-serif"
const rawSize = "16px"
const rawControlSize = "13.333px"
const rawLeading = 1.15
const rawPad = "4px"
const rawBox = "13px"
const rawInk = "light-dark(oklch(0 0 0), oklch(0.93 0 0))"
const rawField = "light-dark(oklch(1 0 0), oklch(0.24 0 0))"
const rawFieldEdge = "light-dark(oklch(0.62 0 0), oklch(0.5 0 0))"
const rawButton = "light-dark(oklch(0.95 0 0), oklch(0.36 0 0))"
const rawButtonEdge = "light-dark(oklch(0.56 0 0), oklch(0.46 0 0))"

const motion = (duration: string) => `calc(${duration} * var(--assembly-motion, 1))`

const settle = {
  transitionDuration: { default: motion(SETTLE), "@media (prefers-reduced-motion: reduce)": "0s" },
  transitionTimingFunction: SETTLE_EASE,
}

const fadeIn = stylex.keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
})

const arriving = {
  animationName: fadeIn,
  animationDuration: { default: motion("320ms"), "@media (prefers-reduced-motion: reduce)": "0s" },
  animationTimingFunction: SETTLE_EASE,
}

const refocus = stylex.keyframes({
  from: { opacity: 0.35, filter: "blur(2px)" },
  to: { opacity: 1, filter: "blur(0px)" },
})

const refocusing = {
  animationName: refocus,
  animationDuration: { default: motion("380ms"), "@media (prefers-reduced-motion: reduce)": "0s" },
  animationTimingFunction: SETTLE_EASE,
}

const swap = stylex.create({
  section: {
    flexDirection: "column",
    alignItems: "flex-start",
    width: SHEET_WIDTH,
    marginBlockStart: space.s8,
  },
  hidden: { opacity: 0 },
  still: { "--assembly-motion": "0" },
  fade: arriving,
  control: { fontFamily: font.sans, ...arriving },
})

const sheet = stylex.create({
  raw: {
    display: "flex",
    flexDirection: "column",
    rowGap: space.s4,
    flexShrink: 0,
    width: SHEET_WIDTH,
    height: SHEET_HEIGHT,
    color: rawInk,
    fontFamily: rawSerif,
    fontSize: rawSize,
    lineHeight: rawLeading,
    transitionProperty: "color",
    ...settle,
  },
  type: {
    fontFamily: font.sans,
    fontSize: text.sm,
    lineHeight: leading.sm,
    color: color.foreground,
    ...refocusing,
  },
})

const bar = stylex.create({
  base: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    columnGap: space.s4,
    flexShrink: 0,
    height: space.s8,
    whiteSpace: "nowrap",
  },
})

const slot = stylex.create({
  base: {
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
    height: space.s8,
    columnGap: space.s2,
  },
  title: { minWidth: 0, flexGrow: 1 },
  filter: { width: width.narrow, justifyContent: "flex-end" },
})

const title = stylex.create({
  raw: {
    fontSize: "1.17em",
    lineHeight: rawLeading,
    fontWeight: 700,
  },
  arene: { fontSize: text.base, lineHeight: leading.base, fontWeight: 600, ...refocusing },
})

const box = stylex.create({
  raw: {
    flexShrink: 0,
    height: BOX_HEIGHT,
    padding: space.s1,
    borderRadius: 0,
    backgroundColor: color.transparent,
    transitionProperty: "border-radius, background-color",
    ...settle,
  },
  surface: { borderRadius: radius.xl, backgroundColor: color.surfaceContainerLow },
})

const grid = stylex.create({
  raw: {
    width: "100%",
    tableLayout: "fixed",
    borderCollapse: "separate",
    borderSpacing: 0,
    isolation: "isolate",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: rawInk,
    transitionProperty: "border-color",
    ...settle,
  },
  surface: { borderColor: color.transparent },
})

const panel = stylex.create({
  raw: {
    position: "relative",
    "::before": {
      content: "''",
      position: "absolute",
      inset: 0,
      zIndex: -1,
      borderRadius: PANEL_RADIUS,
      backgroundColor: color.surfaceContainer,
      boxShadow: shadow.raised,
      pointerEvents: "none",
      opacity: 0,
      transitionProperty: "opacity",
      ...settle,
    },
  },
  surface: { "::before": { opacity: 1 } },
})

const cols = stylex.create({
  check: { width: space.s10 },
  hash: { width: "5rem" },
  changes: { width: "7.5rem" },
  when: { width: "6rem" },
})

const cell = stylex.create({
  raw: {
    paddingInline: rawPad,
    paddingBlock: 0,
    textAlign: "start",
    verticalAlign: "middle",
    whiteSpace: "nowrap",
    outlineWidth: 1,
    outlineStyle: "solid",
    outlineColor: rawInk,
    outlineOffset: "-2px",
    transitionProperty: "padding, outline-color, border-color",
    ...settle,
  },
  surface: { paddingInline: space.s3 },
  rules: { outlineColor: color.transparent },
  truncate: { overflow: "hidden", textOverflow: "ellipsis" },
  body: { height: ROW_HEIGHT },
  lead: {
    position: "relative",
    "::before": {
      content: "''",
      position: "absolute",
      insetBlock: 0,
      insetInlineStart: 0,
      zIndex: -1,
      width: ROW_WIDTH,
      backgroundColor: "var(--assembly-row)",
      borderBlockEndWidth: 1,
      borderBlockEndStyle: "solid",
      borderBlockEndColor: "var(--assembly-seam)",
      borderStartStartRadius: "var(--assembly-corner-start)",
      borderStartEndRadius: "var(--assembly-corner-start)",
      borderEndStartRadius: "var(--assembly-corner-end)",
      borderEndEndRadius: "var(--assembly-corner-end)",
      transitionProperty: "border-color",
      transitionDuration: motion(SETTLE),
      transitionTimingFunction: SETTLE_EASE,
    },
  },
  filler: { height: ROW_HEIGHT, outlineColor: color.transparent },
  empty: { height: `calc(${ROWS_SHOWN} * ${ROW_HEIGHT})`, textAlign: "center" },
})

const head = stylex.create({
  raw: {
    height: HEAD_HEIGHT,
    fontWeight: 700,
    color: "inherit",
    transitionProperty: "padding, outline-color, color",
  },
  muted: {
    fontSize: text.xs,
    lineHeight: leading.xs,
    fontWeight: 500,
    color: color.mutedForeground,
    ...refocusing,
  },
})

const align = stylex.create({
  raw: {
    display: "grid",
    gridTemplateColumns: "0fr auto 1fr",
    alignItems: "center",
    "::before": { content: "''" },
    "::after": { content: "''" },
    transitionProperty: "grid-template-columns",
    ...settle,
  },
  center: { gridTemplateColumns: "1fr auto 1fr" },
  end: { gridTemplateColumns: "1fr auto 0fr" },
})

const row = stylex.create({
  raw: {
    "--assembly-row": color.transparent,
    "--assembly-seam": color.transparent,
    "--assembly-corner-start": "0px",
    "--assembly-corner-end": "0px",
  },
  rules: { "--assembly-seam": { default: color.border, ":last-child": color.transparent } },
  surface: {
    "--assembly-corner-start": { default: "0px", ":first-child": PANEL_RADIUS },
    "--assembly-corner-end": { default: "0px", ":last-child": PANEL_RADIUS },
  },
  hover: {
    "--assembly-row": { default: color.transparent, ":hover": color.itemHighlightBg },
  },
  highlight: { "--assembly-row": color.itemHighlightBg },
  selected: { "--assembly-row": color.muted },
})

const sorter = stylex.create({
  shift: { marginInlineStart: `calc(-1 * ${space.s2})` },
})

const native = stylex.create({
  box: {
    appearance: "auto",
    width: rawBox,
    height: rawBox,
    marginBlock: "3px",
    marginInlineStart: "4px",
    marginInlineEnd: "3px",
    verticalAlign: "middle",
  },
  control: {
    fontFamily: rawSystem,
    fontSize: rawControlSize,
    lineHeight: "normal",
    color: rawInk,
    borderRadius: 0,
  },
  field: {
    appearance: "auto",
    width: "11rem",
    height: "21px",
    paddingBlock: "1px",
    paddingInline: "2px",
    borderWidth: 2,
    borderStyle: "inset",
    borderColor: rawFieldEdge,
    backgroundColor: rawField,
  },
  button: {
    paddingBlock: "1px",
    paddingInline: "6px",
    borderWidth: 2,
    borderStyle: "outset",
    borderColor: rawButtonEdge,
    backgroundColor: rawButton,
  },
})

const hash = stylex.create({
  raw: { transitionProperty: "color", ...settle },
  mono: {
    fontFamily: font.mono,
    fontSize: text.xs,
    lineHeight: leading.xs,
    color: color.mutedForeground,
    ...refocusing,
  },
})

const diff = stylex.create({
  pair: {
    display: "inline-grid",
    gridTemplateColumns: `${ADDED_WIDTH} auto`,
    columnGap: space.s2,
    fontVariantNumeric: "tabular-nums",
  },
  added: { color: color.successInk },
  removed: { color: color.destructiveInk },
  none: { color: color.mutedForeground },
})

const when = stylex.create({
  raw: { transitionProperty: "grid-template-columns, color" },
  muted: { color: color.mutedForeground },
})

const empty = stylex.create({
  raw: {
    display: "inline-flex",
    flexDirection: "column",
    alignItems: "center",
    rowGap: space.s2,
  },
  arene: { rowGap: space.s3 },
  tile: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: space.s8,
    height: space.s8,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color.border,
    borderRadius: radius.lg,
    color: color.mutedForeground,
    "--arene-icon-size": space.s4,
  },
  note: { color: color.mutedForeground },
})

type SortKey = "message" | "changes"
type Sort = { key: SortKey; desc: boolean } | null

const FIRST_DESC: Record<SortKey, boolean> = { message: false, changes: true }

const compare: Record<SortKey, (a: Commit, b: Commit) => number> = {
  message: (a, b) => a.message.localeCompare(b.message),
  changes: (a, b) => a.added + a.removed - (b.added + b.removed),
}

const TARGET_ROW = 1
const PRESELECTED = "8772178"

const target = (id: TargetId, on = true) => (on ? attr("target", id) : {})

const indeterminate = (on: boolean) => (el: HTMLInputElement | null) => {
  if (el) el.indeterminate = on
}

const toggled = (set: ReadonlySet<string>, id: string) => {
  const next = new Set(set)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  return next
}

function Commits({ applied }: { applied: ReadonlySet<StepId> }) {
  const typed = applied.has("type")
  const surfaced = applied.has("surface")
  const titled = applied.has("title")
  const ruled = applied.has("rules")
  const headed = applied.has("header")
  const sortable = applied.has("sort")
  const boxed = applied.has("check")
  const mono = applied.has("hash")
  const diffed = applied.has("changes")
  const aligned = applied.has("when")
  const fielded = applied.has("filter")
  const hovered = applied.has("hover")

  const [query, setQuery] = useState("")
  const [sort, setSort] = useState<Sort>(null)
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set([PRESELECTED]))

  const needle = query.trim().toLowerCase()
  const matched = commits.filter((commit) =>
    [commit.hash, commit.message].some((field) => field.toLowerCase().includes(needle)),
  )
  const rows = (
    sort ? [...matched].sort((a, b) => compare[sort.key](a, b) * (sort.desc ? -1 : 1)) : matched
  ).slice(0, ROWS_SHOWN)
  const picked = rows.filter((commit) => selected.has(commit.hash)).length
  const all = rows.length > 0 && picked === rows.length
  const some = picked > 0 && !all

  const toggleSort = (key: SortKey) =>
    setSort((current) => {
      if (current?.key !== key) return { key, desc: FIRST_DESC[key] }
      if (current.desc === FIRST_DESC[key]) return { key, desc: !current.desc }
      return null
    })
  const toggleAll = () =>
    setSelected((current) => {
      const next = new Set(current)
      for (const commit of rows) {
        if (all) next.delete(commit.hash)
        else next.add(commit.hash)
      }
      return next
    })
  const toggle = (hash: string) => setSelected((current) => toggled(current, hash))

  const cellStyle = (...more: stylex.StyleXStyles[]) =>
    stylex.props(cell.raw, surfaced && cell.surface, ruled && cell.rules, cell.body, ...more)
  const headStyle = stylex.props(
    cell.raw,
    head.raw,
    surfaced && cell.surface,
    ruled && cell.rules,
    headed && head.muted,
  )
  const label = (end: boolean) =>
    stylex.props(align.raw, !headed && align.center, headed && end && align.end)
  const ariaSort = (key: SortKey) => {
    if (!sortable) return undefined
    if (sort?.key !== key) return "none"
    return sort.desc ? "descending" : "ascending"
  }

  const sortHeader = (key: SortKey) => {
    if (!sortable) return key
    const Icon = sort?.key !== key ? CaretUpDownIcon : sort.desc ? ArrowDownIcon : ArrowUpIcon
    return (
      <Button
        variant="ghost"
        size="xs"
        iconPosition="end"
        onClick={() => toggleSort(key)}
        xstyle={[swap.control, surfaced && sorter.shift]}
      >
        {key}
        <Icon aria-hidden="true" />
      </Button>
    )
  }

  const selectAll = boxed ? (
    <Checkbox
      checked={all}
      indeterminate={some}
      disabled={rows.length === 0}
      onCheckedChange={toggleAll}
      aria-label="select all commits"
      xstyle={swap.control}
    />
  ) : (
    <input
      type="checkbox"
      ref={indeterminate(some)}
      checked={all}
      disabled={rows.length === 0}
      onChange={toggleAll}
      aria-label="select all commits"
      {...stylex.props(native.box)}
    />
  )

  const tile = stylex.props(empty.tile, swap.fade)
  const emptyState = fielded ? (
    <>
      <span {...tile} className={clsx("arene-icons", tile.className)}>
        <MagnifyingGlassIcon aria-hidden="true" />
      </span>
      <span {...stylex.props(empty.note, swap.fade)}>no commits match “{query.trim()}”</span>
      <Button variant="ghost" size="sm" onClick={() => setQuery("")} xstyle={swap.control}>
        clear filter
      </Button>
    </>
  ) : (
    <>
      <span>no commits match “{query.trim()}”</span>
      <button
        type="button"
        onClick={() => setQuery("")}
        {...stylex.props(native.control, native.button)}
      >
        clear filter
      </button>
    </>
  )

  return (
    <div {...target("table")} {...stylex.props(sheet.raw, typed && sheet.type)}>
      <div {...stylex.props(bar.base)}>
        <div {...target("title")} {...stylex.props(slot.base, slot.title)}>
          <span {...stylex.props(title.raw, titled && title.arene)}>specimen</span>
        </div>
        <div {...target("filter")} {...stylex.props(slot.base, slot.filter)}>
          {fielded ? (
            <InputGroup xstyle={swap.control}>
              <InputGroupAddon>
                <MagnifyingGlassIcon aria-hidden="true" />
              </InputGroupAddon>
              <Input
                placeholder="search commits"
                aria-label="search commits"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </InputGroup>
          ) : (
            <input
              type="text"
              placeholder="search"
              aria-label="search commits"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              {...stylex.props(native.control, native.field)}
            />
          )}
        </div>
      </div>

      <div {...stylex.props(box.raw, surfaced && box.surface)}>
        <table {...stylex.props(grid.raw, surfaced && grid.surface)}>
          <colgroup>
            <col {...stylex.props(cols.check)} />
            <col {...stylex.props(cols.hash)} />
            <col />
            <col {...stylex.props(cols.changes)} />
            <col {...stylex.props(cols.when)} />
          </colgroup>
          <thead>
            <tr {...target("header")}>
              <th scope="col" {...headStyle}>
                <span {...label(false)}>{selectAll}</span>
              </th>
              <th scope="col" {...headStyle}>
                <span {...label(false)}>commit</span>
              </th>
              <th scope="col" aria-sort={ariaSort("message")} {...headStyle}>
                <span {...label(false)}>{sortHeader("message")}</span>
              </th>
              <th scope="col" aria-sort={ariaSort("changes")} {...target("sort")} {...headStyle}>
                <span {...label(false)}>{sortHeader("changes")}</span>
              </th>
              <th scope="col" {...headStyle}>
                <span {...label(aligned)}>when</span>
              </th>
            </tr>
          </thead>
          <tbody {...stylex.props(panel.raw, surfaced && panel.surface)}>
            {rows.length === 0 ? (
              <tr {...stylex.props(row.raw)}>
                <td colSpan={5} {...cellStyle(cell.empty)}>
                  <span {...stylex.props(empty.raw, fielded && empty.arene)}>{emptyState}</span>
                </td>
              </tr>
            ) : (
              rows.map((commit, index) => {
                const focus = index === TARGET_ROW
                const on = selected.has(commit.hash)
                return (
                  <tr
                    key={index}
                    {...target("row", focus)}
                    {...stylex.props(
                      row.raw,
                      ruled && row.rules,
                      surfaced && row.surface,
                      hovered && row.hover,
                      hovered && focus && row.highlight,
                      boxed && on && row.selected,
                    )}
                  >
                    <td {...target("check", focus)} {...cellStyle(cell.lead)}>
                      {boxed ? (
                        <Checkbox
                          checked={on}
                          onCheckedChange={() => toggle(commit.hash)}
                          aria-label={`select ${commit.hash}`}
                          xstyle={swap.control}
                        />
                      ) : (
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => toggle(commit.hash)}
                          aria-label={`select ${commit.hash}`}
                          {...stylex.props(native.box)}
                        />
                      )}
                    </td>
                    <td {...target("hash", focus)} {...cellStyle()}>
                      <span {...stylex.props(hash.raw, mono && hash.mono)}>{commit.hash}</span>
                    </td>
                    <td title={commit.message} {...cellStyle(cell.truncate)}>
                      {commit.message}
                    </td>
                    <td {...target("changes", focus)} {...cellStyle()}>
                      {diffed ? (
                        <span {...stylex.props(diff.pair, swap.fade)}>
                          <span {...stylex.props(diff.added, commit.added === 0 && diff.none)}>
                            +{commit.added}
                          </span>
                          <span {...stylex.props(diff.removed, commit.removed === 0 && diff.none)}>
                            −{commit.removed}
                          </span>
                        </span>
                      ) : (
                        `${commit.added} / ${commit.removed}`
                      )}
                    </td>
                    <td {...target("when", focus)} {...cellStyle()}>
                      <span
                        {...stylex.props(
                          align.raw,
                          aligned && align.end,
                          when.raw,
                          aligned && when.muted,
                        )}
                      >
                        {commit.when}
                      </span>
                    </td>
                  </tr>
                )
              })
            )}
            {rows.length > 0 &&
              Array.from({ length: Math.max(0, ROWS_SHOWN - rows.length) }, (_, k) => (
                <tr key={`filler-${k}`} aria-hidden="true">
                  <td colSpan={5} {...stylex.props(cell.raw, cell.filler)} />
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function Specimen({ applied, still }: { applied: ReadonlySet<StepId>; still: boolean }) {
  return (
    <div
      {...attr("section", "specimen")}
      {...stylex.props(swap.section, visibility.flexFromMd, still ? swap.still : swap.hidden)}
    >
      <Commits applied={applied} />
    </div>
  )
}
