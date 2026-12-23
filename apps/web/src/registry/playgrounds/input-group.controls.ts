import {
  choice,
  definePlayground,
  expr,
  from,
  icon,
  jsx,
  snippet,
  toggle,
  ui,
} from "../../lib/playground"

export default definePlayground({
  controls: {
    align: choice(["inline-start", "inline-end", "block-start", "block-end"], {
      fallback: "inline-start",
      initial: "inline-end",
    }),
    size: choice(["default", "sm"], { fallback: "default" }),
    readOnly: toggle(),
    disabled: toggle(),
    invalid: toggle(),
  },
  code: ({ align, ...props }) =>
    snippet(
      [
        icon("MagnifyingGlass"),
        ui("input", "Input"),
        ui("input-group", "InputGroup", "InputGroupAddon", "InputGroupText"),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "InputGroup",
        { ...props, xstyle: expr("widths.xs") },
        jsx("Input", {
          placeholder: "Search projects",
          "aria-label": "Search projects",
          readOnly: props.readOnly,
        }),
        jsx("InputGroupAddon", {}, '<MagnifyingGlassIcon aria-hidden="true" />'),
        jsx("InputGroupAddon", { align }, jsx("InputGroupText", {}, "12 results")),
      ),
    ),
})
