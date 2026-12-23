import { Field, FieldLabel } from "@ui/base/field"
import { Fieldset, FieldsetLegend } from "@ui/base/fieldset"
import { Input } from "@ui/base/input"
import type { SpacingStep } from "@ui/lib/spacing"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./fieldset.controls"

export default function FieldsetPlayground({
  variant,
  gap,
  disabled,
}: PlaygroundValues<typeof controls>) {
  return (
    <Fieldset gap={gap as SpacingStep} disabled={disabled} xstyle={widths.xs}>
      <FieldsetLegend variant={variant}>Personal information</FieldsetLegend>
      <Field>
        <FieldLabel>First name</FieldLabel>
        <Input placeholder="Emmy" />
      </Field>
      <Field>
        <FieldLabel>Last name</FieldLabel>
        <Input placeholder="Noether" />
      </Field>
    </Fieldset>
  )
}
