import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { Field, FieldGroup, FieldLabel } from "@ui/base/field"
import { Input } from "@ui/base/input"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@ui/base/popover"
import { HStack } from "@ui/base/stack"

const styles = stylex.create({
  label: { flexGrow: 0, flexShrink: 0, flexBasis: "4rem" },
  actions: { justifyContent: "flex-end" },
})

export default function PopoverForm() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Open popover</PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
        </PopoverHeader>
        <FieldGroup gap={2}>
          <Field orientation="horizontal">
            <FieldLabel xstyle={styles.label}>Width</FieldLabel>
            <Input id="popover-form-width" defaultValue="100%" />
          </Field>
          <Field orientation="horizontal">
            <FieldLabel xstyle={styles.label}>Height</FieldLabel>
            <Input id="popover-form-height" defaultValue="25px" />
          </Field>
          <HStack gap={2} xstyle={styles.actions}>
            <PopoverClose render={<Button variant="ghost" size="sm" />}>Cancel</PopoverClose>
            <PopoverClose render={<Button size="sm" />}>Save</PopoverClose>
          </HStack>
        </FieldGroup>
      </PopoverContent>
    </Popover>
  )
}
