export type ChangeKind = "added" | "changed" | "fixed"

export type Change = { kind: ChangeKind; text: string; doc?: string }

export type Release = {
  id: string
  date: string
  title: string
  summary: string
  shot?: { alt: string; width: number; height: number }
  changes: Change[]
}

export type Scheme = "light" | "dark"

export const releaseShotPath = (id: string, scheme: Scheme) => `/changelog/${id}-${scheme}.webp`

export const changeKinds: { value: ChangeKind; label: string }[] = [
  { value: "added", label: "Added" },
  { value: "changed", label: "Changed" },
  { value: "fixed", label: "Fixed" },
]

export const releases: Release[] = [
  {
    id: "2026-11-16",
    date: "2026-11-16",
    title: "Middle Truncate",
    summary:
      "A path, hash or URL that keeps its start and its end. The browser's layout cuts it, so no script measures the text.",
    changes: [{ kind: "added", text: "Middle Truncate", doc: "components/middle-truncate" }],
  },
  {
    id: "2026-11-11",
    date: "2026-11-11",
    title: "Chat components",
    summary:
      "Seven components for chat interfaces, ported from shadcn and redrawn on carbon's surfaces.",
    shot: {
      alt: "Message Scroller holding a chat thread, with a composer below it",
      width: 1400,
      height: 1192,
    },
    changes: [
      { kind: "added", text: "Bubble", doc: "components/bubble" },
      { kind: "added", text: "Message", doc: "components/message" },
      { kind: "added", text: "Message Scroller", doc: "components/message-scroller" },
      { kind: "added", text: "Attachment", doc: "components/attachment" },
      { kind: "added", text: "Trace", doc: "components/trace" },
      { kind: "added", text: "Questionnaire", doc: "components/questionnaire" },
      { kind: "added", text: "Marker", doc: "components/marker" },
      {
        kind: "changed",
        text: "Avatar examples show carbon's contributors",
        doc: "components/avatar",
      },
    ],
  },
  {
    id: "2026-11-10",
    date: "2026-11-10",
    title: "Calendar, Data Table and Carousel",
    summary:
      "Dates, tables and carousels, plus layout and type primitives with a width scale, and three new guides.",
    shot: {
      alt: "Data Table with a filter, sortable columns, row selection and pagination",
      width: 1400,
      height: 816,
    },
    changes: [
      { kind: "added", text: "Calendar and Date Picker", doc: "components/calendar" },
      { kind: "added", text: "Data Table", doc: "components/data-table" },
      { kind: "added", text: "Carousel", doc: "components/carousel" },
      { kind: "added", text: "Text, Heading, Grid and Container", doc: "components/text" },
      { kind: "added", text: "Styling, Layout and Theming guides", doc: "styling" },
      { kind: "added", text: "An xl3 step in the type scale", doc: "theming" },
      {
        kind: "changed",
        text: "Command palette is a tray holding a raised panel",
        doc: "components/command",
      },
      {
        kind: "changed",
        text: "Raised buttons press by scaling to 97%",
        doc: "components/button",
      },
      {
        kind: "changed",
        text: "Outline is the raised neutral key; secondary is a flat fill",
        doc: "components/button",
      },
      {
        kind: "changed",
        text: "The docs callout is Alert, with flat tinted variants",
        doc: "components/alert",
      },
      {
        kind: "changed",
        text: "Radio takes the checkbox's flat choice material",
        doc: "components/radio-group",
      },
      {
        kind: "changed",
        text: "Heading takes a default size per level",
        doc: "components/heading",
      },
      { kind: "changed", text: "Icons moved from Lucide to Phosphor" },
      {
        kind: "fixed",
        text: "Selecting a command selects the package manager word with it",
        doc: "components/code-block",
      },
      {
        kind: "fixed",
        text: "Command dialog opens without a transition",
        doc: "components/command",
      },
      {
        kind: "fixed",
        text: "Default alert has a card fill and a full-strength icon",
        doc: "components/alert",
      },
      { kind: "fixed", text: "Light well keys keep their 0.5px hairline" },
      { kind: "fixed", text: "Search orders groups by their best match" },
    ],
  },
  {
    id: "2026-11-09",
    date: "2026-11-09",
    title: "First release",
    summary:
      "The base components, theme tokens and icons, published as a shadcn registry with Markdown for agents.",
    shot: {
      alt: "The Button page in the carbon docs, with its preview, source and install command",
      width: 2880,
      height: 1800,
    },
    changes: [
      {
        kind: "added",
        text: "Base components, theme tokens and shared states",
        doc: "installation",
      },
      { kind: "added", text: "Icon package" },
      {
        kind: "added",
        text: "shadcn registry: npx shadcn add @carbon/<name>",
        doc: "installation",
      },
      { kind: "added", text: "Every docs page as Markdown, plus llms.txt" },
      {
        kind: "fixed",
        text: "Dark well is lighter so tab trays read against the page",
        doc: "components/tabs",
      },
      {
        kind: "fixed",
        text: "Code block actions stay pinned while a preview scrolls",
        doc: "components/code-block",
      },
      {
        kind: "fixed",
        text: "Wrapped install commands flow like a paragraph",
        doc: "components/code-block",
      },
    ],
  },
]

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
})

export const formatReleaseDate = (date: string) => dateFormat.format(new Date(`${date}T00:00:00Z`))
