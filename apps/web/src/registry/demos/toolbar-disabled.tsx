import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarInput } from "@ui/base/toolbar"
import { VStack } from "@ui/base/stack"
export default function ToolbarDisabled() {
  return (
    <VStack gap={4}>
      <Toolbar aria-label="Partially disabled">
        <ToolbarButton>Undo</ToolbarButton>
        <ToolbarButton disabled>Redo</ToolbarButton>
        <ToolbarButton disabled focusableWhenDisabled={false}>
          Delete
        </ToolbarButton>
        <ToolbarGroup disabled>
          <ToolbarButton>Copy</ToolbarButton>
        </ToolbarGroup>
      </Toolbar>
      <Toolbar disabled aria-label="Disabled toolbar">
        <ToolbarButton>Save</ToolbarButton>
        <ToolbarInput aria-label="Name" defaultValue="Untitled" />
      </Toolbar>
    </VStack>
  )
}
