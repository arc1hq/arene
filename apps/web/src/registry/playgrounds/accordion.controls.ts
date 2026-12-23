import { definePlayground, expr, from, jsx, snippet, toggle, ui } from "../../lib/playground"

const items = [
  [
    "drafts",
    "Where are my drafts saved?",
    "Drafts save to your workspace every few seconds. A deleted draft stays in\nthe trash for 30 days before it is removed.",
  ],
  [
    "sharing",
    "Who can see a shared notebook?",
    "Only the people you invite. A link can be view-only or editable.",
  ],
  [
    "offline",
    "Can I work without a connection?",
    "Yes. Edits you make offline sync the next time you connect.",
  ],
] as const

export default definePlayground({
  controls: {
    multiple: toggle(),
    disabled: toggle(),
  },
  code: (props, { multiple }) =>
    snippet(
      [
        ui("accordion", "Accordion", "AccordionContent", "AccordionItem", "AccordionTrigger"),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "Accordion",
        {
          ...props,
          defaultValue: expr(multiple ? '["drafts", "sharing"]' : '["drafts"]'),
          xstyle: expr("widths.lg"),
        },
        ...items.map(([value, question, answer]) =>
          jsx(
            "AccordionItem",
            { value },
            jsx("AccordionTrigger", {}, question),
            jsx("AccordionContent", {}, answer),
          ),
        ),
      ),
    ),
})
