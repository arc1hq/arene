import {
  choice,
  definePlayground,
  expr,
  from,
  jsx,
  range,
  snippet,
  toggle,
  ui,
} from "../../lib/playground"

const states = {
  single: "const [selected, setSelected] = useState<Date | undefined>(new Date(2025, 5, 12))",
  multiple: `const [selected, setSelected] = useState<Date[] | undefined>([
  new Date(2025, 5, 10),
  new Date(2025, 5, 12),
  new Date(2025, 5, 19),
])`,
  range: `const [selected, setSelected] = useState<DateRange | undefined>({
  from: new Date(2025, 5, 10),
  to: new Date(2025, 5, 19),
})`,
}

export default definePlayground({
  controls: {
    mode: choice(["single", "multiple", "range"]),
    captionLayout: choice(["label", "dropdown", "dropdown-months", "dropdown-years"], {
      fallback: "label",
    }),
    numberOfMonths: range({ min: 1, max: 2, step: 1, initial: 1, fallback: 1 }),
    showOutsideDays: toggle({ fallback: true }),
    showWeekNumber: toggle(),
  },
  code: (props, { mode }) =>
    snippet(
      [from("react", "useState"), ui("calendar", "Calendar", mode === "range" && "type DateRange")],
      jsx("Calendar", {
        ...props,
        defaultMonth: expr("new Date(2025, 5)"),
        selected: expr("selected"),
        onSelect: expr("setSelected"),
      }),
      [states[mode]],
    ),
})
