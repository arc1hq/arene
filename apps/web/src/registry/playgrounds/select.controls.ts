import {
  choice,
  definePlayground,
  expr,
  from,
  jsx,
  snippet,
  toggle,
  ui,
} from "../../lib/playground"

const items = `
const items = [
  { label: "Select an element", value: null },
  { label: "Hydrogen", value: "hydrogen" },
  { label: "Helium", value: "helium" },
  { label: "Arene", value: "arene" },
  { label: "Nitrogen", value: "nitrogen" },
  { label: "Oxygen", value: "oxygen" },
]`

const options = `{items.map((item) => (
  <SelectItem key={item.value} value={item.value}>
    {item.label}
  </SelectItem>
))}`

export default definePlayground({
  controls: {
    size: choice(["default", "sm"], { fallback: "default" }),
    disabled: toggle(),
    "aria-invalid": toggle(),
    alignItemWithTrigger: toggle({ fallback: true }),
    side: choice(["top", "bottom", "left", "right", "inline-start", "inline-end"], {
      fallback: "bottom",
      when: ({ alignItemWithTrigger }) => !alignItemWithTrigger,
    }),
  },
  code: ({ size, disabled, "aria-invalid": invalid, alignItemWithTrigger, side }) =>
    snippet(
      [
        ui(
          "select",
          "Select",
          "SelectContent",
          "SelectGroup",
          "SelectItem",
          "SelectLabel",
          "SelectTrigger",
          "SelectValue",
        ),
        from("@/theme/widths", "widths"),
        items,
      ],
      jsx(
        "Select",
        { items: expr("items"), disabled },
        jsx(
          "SelectTrigger",
          {
            size,
            xstyle: expr("widths.narrow"),
            "aria-label": "Element",
            "aria-invalid": invalid,
          },
          jsx("SelectValue"),
        ),
        jsx(
          "SelectContent",
          { alignItemWithTrigger, side },
          jsx("SelectGroup", {}, jsx("SelectLabel", {}, "Elements"), options),
        ),
      ),
    ),
})
