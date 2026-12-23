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
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./popover.controls"

export default function PopoverPlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Open popover</PopoverTrigger>
      <PopoverContent {...props}>
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the size of the selected frame.</PopoverDescription>
        </PopoverHeader>
        <FieldGroup gap={3}>
          <Field>
            <FieldLabel>Width</FieldLabel>
            <Input defaultValue="100%" />
          </Field>
          <Field>
            <FieldLabel>Height</FieldLabel>
            <Input defaultValue="auto" />
          </Field>
        </FieldGroup>
      </PopoverContent>
    </Popover>
  )
}
