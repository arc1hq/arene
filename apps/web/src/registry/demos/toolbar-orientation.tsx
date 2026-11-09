import * as stylex from "@stylexjs/stylex"
import { Toolbar, ToolbarButton, ToolbarSeparator, ToolbarInput } from "@ui/base/toolbar"
import { VStack } from "@ui/base/stack"
const styles = stylex.create({ input: { width: "10rem" } })

export default function ToolbarOrientation() {
  return (
    <VStack gap={4}>
      {(["horizontal", "vertical"] as const).map((orientation) => (
        <Toolbar key={orientation} orientation={orientation} aria-label={`${orientation} toolbar`}>
          <ToolbarButton>Undo</ToolbarButton>
          <ToolbarSeparator />
          <ToolbarButton>Redo</ToolbarButton>
          <ToolbarInput
            aria-label="Document name"
            placeholder="Document name"
            xstyle={styles.input}
          />
        </Toolbar>
      ))}
    </VStack>
  )
}
