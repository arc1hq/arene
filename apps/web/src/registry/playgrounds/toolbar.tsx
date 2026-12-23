import { TextAlignLeftIcon } from "@phosphor-icons/react/dist/csr/TextAlignLeft"
import { TextAlignRightIcon } from "@phosphor-icons/react/dist/csr/TextAlignRight"
import { ToggleGroup } from "@ui/base/toggle-group"
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
  ToolbarToggle,
} from "@ui/base/toolbar"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./toolbar.controls"

export default function ToolbarPlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <Toolbar {...props} aria-label="Formatting">
      <ToggleGroup
        aria-label="Alignment"
        orientation={props.orientation}
        defaultValue={["left"]}
        spacing={0}
      >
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
    </Toolbar>
  )
}
