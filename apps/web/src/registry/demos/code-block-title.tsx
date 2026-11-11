import { CodeBlock, Pre } from "@ui/base/code-block"
import { VStack } from "@ui/base/stack"
import { FileTsIcon } from "@phosphor-icons/react/dist/csr/FileTs"
import { widths } from "@ui/theme/widths"

const source = `export function formatBytes(bytes: number) {
  const units = ["B", "kB", "MB", "GB"]
  const exponent = Math.min(Math.floor(Math.log10(bytes) / 3), units.length - 1)
  return \`\${(bytes / 1000 ** exponent).toFixed(1)} \${units[exponent]}\`
}`

export default function CodeBlockTitle() {
  return (
    <VStack gap={6} xstyle={widths.lg}>
      <CodeBlock title="src/lib/format-bytes.ts" icon={<FileTsIcon />}>
        <Pre>
          <code>{source}</code>
        </Pre>
      </CodeBlock>
      <CodeBlock title="Response">
        <Pre>
          <code>{"HTTP/1.1 204 No Content"}</code>
        </Pre>
      </CodeBlock>
    </VStack>
  )
}
