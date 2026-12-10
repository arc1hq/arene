import { Field, FieldDescription, FieldLabel } from "@ui/base/field"
import { Input } from "@ui/base/input"
import { widths } from "@ui/theme/widths"

export default function InputReadOnly() {
  return (
    <Field xstyle={widths.xs}>
      <FieldLabel>Workspace ID</FieldLabel>
      <Input readOnly defaultValue="ws_8f2c41d0" />
      <FieldDescription>Set when the workspace was created.</FieldDescription>
    </Field>
  )
}
