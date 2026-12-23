import {
  choice,
  definePlayground,
  expr,
  from,
  jsx,
  snippet,
  text,
  toggle,
  ui,
} from "../../lib/playground"

export default definePlayground({
  controls: {
    size: choice(["default", "sm"], { fallback: "default" }),
    placeholder: text("Pick a date", { fallback: "Pick a date" }),
    "aria-invalid": toggle(),
    disabled: toggle(),
  },
  code: (props) =>
    snippet(
      [
        from("react", "useState"),
        ui("calendar", "Calendar"),
        ui("date-picker", "DatePicker", "DatePickerContent", "DatePickerTrigger"),
      ],
      jsx(
        "DatePicker",
        { open: expr("open"), onOpenChange: expr("setOpen") },
        jsx(
          "DatePickerTrigger",
          { "aria-label": "Date", ...props },
          '{date?.toLocaleDateString("en-US", { dateStyle: "long" })}',
        ),
        jsx(
          "DatePickerContent",
          {},
          jsx("Calendar", {
            mode: "single",
            selected: expr("date"),
            onSelect: expr("(next) => {\n  setDate(next)\n  setOpen(false)\n}"),
          }),
        ),
      ),
      ["const [open, setOpen] = useState(false)", "const [date, setDate] = useState<Date>()"],
    ),
})
