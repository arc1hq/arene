import { choice, definePlayground, expr, jsx, snippet, toggle, ui } from "../../lib/playground"

const typefaces = `
const typefaces = ["Geist", "Inter", "Manrope", "Source Serif", "JetBrains Mono"]`

const options = `{(item: string) => (
  <ComboboxItem key={item} value={item}>
    {item}
  </ComboboxItem>
)}`

export default definePlayground({
  controls: {
    showTrigger: toggle({ fallback: true }),
    showClear: toggle(),
    disabled: toggle(),
    "aria-invalid": toggle(),
    side: choice(["top", "bottom", "left", "right", "inline-start", "inline-end"], {
      fallback: "bottom",
    }),
  },
  code: ({ side, ...input }, { showClear }) =>
    snippet(
      [
        ui(
          "combobox",
          "Combobox",
          "ComboboxContent",
          "ComboboxEmpty",
          "ComboboxInput",
          "ComboboxItem",
          "ComboboxList",
        ),
        typefaces,
      ],
      jsx(
        "Combobox",
        { items: expr("typefaces"), defaultValue: showClear ? "Geist" : undefined },
        jsx("ComboboxInput", {
          placeholder: "Select a typeface",
          "aria-label": "Typeface",
          ...input,
        }),
        jsx(
          "ComboboxContent",
          { side },
          jsx("ComboboxEmpty", {}, "No items found."),
          jsx("ComboboxList", {}, options),
        ),
      ),
    ),
})
