import { choice, definePlayground, expr, from, icon, jsx, snippet, ui } from "../../lib/playground"

export default definePlayground({
  controls: {
    align: choice(["start", "end"], { fallback: "start" }),
    gap: choice(
      ["0", "0.5", "1", "1.5", "2", "2.5", "3", "3.5", "4", "5", "6", "8", "10", "12", "16", "24"],
      { fallback: "1.5" },
    ),
  },
  code: ({ align, gap }) =>
    snippet(
      [
        icon("FileText"),
        ui(
          "attachment",
          "Attachment",
          "AttachmentContent",
          "AttachmentDescription",
          "AttachmentMedia",
          "AttachmentTitle",
        ),
        ui("avatar", "Avatar", "AvatarFallback"),
        ui("bubble", "Bubble", "BubbleContent"),
        ui("message", "Message", "MessageAvatar", "MessageContent", "MessageHeader"),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "Message",
        { align, xstyle: expr("widths.sm") },
        jsx("MessageAvatar", {}, jsx("Avatar", {}, jsx("AvatarFallback", {}, "AL"))),
        jsx("MessageHeader", {}, "Ada"),
        jsx(
          "MessageContent",
          { gap: gap && expr(gap) },
          jsx(
            "Bubble",
            { variant: "secondary" },
            jsx("BubbleContent", {}, "I reran the benchmark on both machines."),
          ),
          jsx(
            "Attachment",
            {},
            jsx("AttachmentMedia", {}, '<FileTextIcon aria-hidden="true" />'),
            jsx(
              "AttachmentContent",
              {},
              jsx("AttachmentTitle", {}, "benchmark.pdf"),
              jsx("AttachmentDescription", {}, "PDF · 340 KB"),
            ),
          ),
        ),
      ),
    ),
})
