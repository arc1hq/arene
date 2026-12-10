import { Field, FieldDescription, FieldLabel } from "@ui/base/field"
import { NativeSelect, NativeSelectOption } from "@ui/base/native-select"
import { widths } from "@ui/theme/widths"

export default function NativeSelectReadOnly() {
  return (
    <Field xstyle={widths.xs}>
      <FieldLabel>Billing currency</FieldLabel>
      <NativeSelect name="currency" defaultValue="eur" readOnly>
        <NativeSelectOption value="usd">US dollar</NativeSelectOption>
        <NativeSelectOption value="eur">Euro</NativeSelectOption>
        <NativeSelectOption value="gbp">Pound sterling</NativeSelectOption>
      </NativeSelect>
      <FieldDescription>Set when the account was opened.</FieldDescription>
    </Field>
  )
}
