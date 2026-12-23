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

const tags = `
const tags = ["accessibility", "bug", "design", "docs", "feature", "fix", "release"]`

const options = `{(tag: string) => (
  <AutocompleteItem key={tag} value={tag}>
    {tag}
  </AutocompleteItem>
)}`

export default definePlayground({
  controls: {
    showTrigger: toggle(),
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
          "autocomplete",
          "Autocomplete",
          "AutocompleteContent",
          "AutocompleteEmpty",
          "AutocompleteInput",
          "AutocompleteItem",
          "AutocompleteList",
        ),
        from("@/theme/widths", "widths"),
        tags,
      ],
      jsx(
        "Autocomplete",
        { items: expr("tags"), defaultValue: showClear ? "feature" : undefined },
        jsx("AutocompleteInput", {
          placeholder: "e.g. feature",
          "aria-label": "Tag",
          xstyle: expr("widths.narrow"),
          ...input,
        }),
        jsx(
          "AutocompleteContent",
          { side },
          jsx("AutocompleteEmpty", {}, "No tags found."),
          jsx("AutocompleteList", {}, options),
        ),
      ),
    ),
})
