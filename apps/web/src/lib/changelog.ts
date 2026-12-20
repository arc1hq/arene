export type ChangeKind = "breaking" | "added" | "changed" | "fixed"

type ChangeBase = { text: string; doc?: string; page?: "/studio" }

export type Change =
  | (ChangeBase & { kind: Exclude<ChangeKind, "breaking"> })
  | (ChangeBase & { kind: "breaking"; migration: string })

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
  { value: "breaking", label: "Breaking" },
  { value: "added", label: "Added" },
  { value: "changed", label: "Changed" },
  { value: "fixed", label: "Fixed" },
]

export const releases: Release[] = [
  {
    id: "2026-12-15",
    date: "2026-12-15",
    title: "Theme toggle studio",
    summary:
      "Design the switch between light and dark as a view transition, then copy the code that runs it.",
    shot: {
      alt: "The theme toggle studio, with a preview card beside its effect, origin, duration and easing controls",
      width: 2880,
      height: 1800,
    },
    changes: [
      {
        kind: "added",
        text: "Theme toggle studio: seven effects, each with its own options",
        page: "/studio",
      },
      { kind: "added", text: "A custom easing curve with undo and redo" },
      {
        kind: "added",
        text: "Typed `toggleTheme` and CSS to copy, highlighted as you change them",
      },
      {
        kind: "fixed",
        text: "With Reverse on, switching back to dark no longer hides the light page behind black",
        page: "/studio",
      },
    ],
  },
  {
    id: "2026-12-10",
    date: "2026-12-10",
    title: "Accessibility and surfaces",
    summary: "Every component page passes axe at WCAG 2.2 AA in both schemes.",
    changes: [
      { kind: "added", text: "Link", doc: "components/link" },
      { kind: "added", text: "Native Select", doc: "components/native-select" },
      { kind: "added", text: "Aspect Ratio", doc: "components/aspect-ratio" },
      { kind: "added", text: "Autocomplete", doc: "components/autocomplete" },
      { kind: "added", text: "Attachment Dropzone", doc: "components/attachment" },
      { kind: "added", text: "Button `loading`", doc: "components/button" },
      { kind: "added", text: "Dialog `size`", doc: "components/dialog" },
      { kind: "added", text: "Themeable `radius`", doc: "theming" },
      {
        kind: "changed",
        text: "Dark surfaces get lighter at each level",
      },
      { kind: "changed", text: "Popups close faster than they open" },
      {
        kind: "fixed",
        text: "Text and focus rings meet WCAG contrast, in forced colors too",
      },
    ],
  },
  {
    id: "2026-12-07",
    date: "2026-12-07",
    title: "Alignment fixes",
    summary: "Three fixes for parts that sat off their insets or their frame.",
    changes: [
      {
        kind: "fixed",
        text: "The large button's icon and the dialog close glyph sit on their insets",
        doc: "components/button",
      },
      {
        kind: "fixed",
        text: "Data Table pagination collapses below md",
        doc: "components/data-table",
      },
      {
        kind: "fixed",
        text: "An input in a group keeps the frame's height",
        doc: "components/input-group",
      },
    ],
  },
  {
    id: "2026-11-16",
    date: "2026-11-16",
    title: "Middle Truncate",
    summary:
      "A path, hash or URL that keeps its start and its end. CSS makes the cut before any script runs.",
    changes: [{ kind: "added", text: "Middle Truncate", doc: "components/middle-truncate" }],
  },
  {
    id: "2026-11-11",
    date: "2026-11-11",
    title: "Chat components",
    summary:
      "Seven components for chat interfaces, ported from shadcn and redrawn on arene's surfaces.",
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
        text: "Avatar examples show arene's contributors",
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
      alt: "The Button page in the arene docs, with its preview, source and install command",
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
        text: "shadcn registry: npx shadcn add @arene/<name>",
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
