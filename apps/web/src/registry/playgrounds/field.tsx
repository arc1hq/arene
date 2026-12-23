import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  fieldStyles,
} from "@ui/base/field"
import { Input } from "@ui/base/input"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./field.controls"

export default function FieldPlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <FieldGroup xstyle={widths.lg}>
      <Field {...props}>
        <FieldContent>
          <FieldLabel>Username</FieldLabel>
          <FieldDescription>Shown on every notebook entry you write.</FieldDescription>
          {props.invalid && <FieldError>That username is taken.</FieldError>}
        </FieldContent>
        <Input
          defaultValue="ada"
          xstyle={props.orientation === "vertical" ? undefined : fieldStyles.control}
        />
      </Field>
    </FieldGroup>
  )
}
