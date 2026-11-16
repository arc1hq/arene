import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { Field, FieldGroup, FieldLabel } from "@ui/base/field"
import { Input } from "@ui/base/input"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@ui/base/popover"

const styles = stylex.create({
  content: { width: "20rem" },
  label: { flexGrow: 0, flexShrink: 0, flexBasis: "6rem" },
})

const dimensions = [
  { id: "popover-demo-width", label: "Width", value: "100%" },
  { id: "popover-demo-max-width", label: "Max. width", value: "640px" },
  { id: "popover-demo-height", label: "Height", value: "auto" },
  { id: "popover-demo-max-height", label: "Max. height", value: "none" },
]

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Open popover</PopoverTrigger>
      <PopoverContent xstyle={styles.content}>
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the size of the selected frame.</PopoverDescription>
        </PopoverHeader>
        <FieldGroup gap={2}>
          {dimensions.map((dimension) => (
            <Field key={dimension.id} orientation="horizontal">
              <FieldLabel xstyle={styles.label}>{dimension.label}</FieldLabel>
              <Input id={dimension.id} defaultValue={dimension.value} />
            </Field>
          ))}
        </FieldGroup>
      </PopoverContent>
    </Popover>
  )
}
