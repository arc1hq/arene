import { TextAlignLeftIcon } from "@phosphor-icons/react/dist/csr/TextAlignLeft"
import { TextAlignRightIcon } from "@phosphor-icons/react/dist/csr/TextAlignRight"
import {
  Toolbar,
  ToolbarButton,
  ToolbarToggle,
  ToolbarGroup,
  ToolbarLink,
  ToolbarSeparator,
} from "@ui/base/toolbar"
import { ToggleGroup } from "@ui/base/toggle-group"

export default function ToolbarDemo() {
  return (
    <Toolbar aria-label="Formatting">
      <ToggleGroup aria-label="Alignment" defaultValue={["left"]} spacing={0}>
        <ToolbarToggle value="left" aria-label="Align left">
          <TextAlignLeftIcon aria-hidden="true" />
        </ToolbarToggle>
        <ToolbarToggle value="right" aria-label="Align right">
          <TextAlignRightIcon aria-hidden="true" />
        </ToolbarToggle>
      </ToggleGroup>
      <ToolbarSeparator />
      <ToolbarGroup aria-label="Numerical format">
        <ToolbarButton aria-label="Format as currency">$</ToolbarButton>
        <ToolbarButton aria-label="Format as percent">%</ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarLink href="#usage">Edited 51m ago</ToolbarLink>
    </Toolbar>
  )
}
