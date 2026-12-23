import { choice, definePlayground, jsx, snippet, ui } from "../../lib/playground"

export default definePlayground({
  controls: {
    size: choice(["none", "xs", "sm", "base", "lg", "xl2", "xl3", "xl4"], { fallback: "none" }),
    tone: choice(["none", "muted"], { fallback: "none" }),
    weight: choice(["none", "normal", "medium", "semibold", "bold"], { fallback: "none" }),
  },
  code: (props) =>
    snippet([ui("text", "Text")], jsx("Text", props, "Your changes are live on arene.style.")),
})
