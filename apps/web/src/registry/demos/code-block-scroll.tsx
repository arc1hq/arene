import * as stylex from "@stylexjs/stylex"
import { CodeBlock, Pre } from "@ui/base/code-block"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  viewport: { maxHeight: "16rem" },
})

const routes = ["/api/chat", "/api/threads", "/api/files/upload", "/api/search?q=release+notes"]

const logs = Array.from({ length: 40 }, (_, index) => {
  const line = String(index + 1).padStart(2, "0")
  const route = routes[index % routes.length]
  return `[${line}] GET ${route} 200 in ${12 + ((index * 7) % 40)}ms (cache ${index % 3 === 0 ? "miss" : "hit"})`
}).join("\n")

export default function CodeBlockScroll() {
  return (
    <div {...stylex.props(widths.lg)}>
      <CodeBlock title="server.log" viewportProps={{ xstyle: styles.viewport }}>
        <Pre>
          <code>{logs}</code>
        </Pre>
      </CodeBlock>
    </div>
  )
}
