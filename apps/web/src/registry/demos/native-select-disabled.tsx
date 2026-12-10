import { Field, FieldLabel } from "@ui/base/field"
import { NativeSelect, NativeSelectOption } from "@ui/base/native-select"
import { HStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function NativeSelectDisabled() {
  return (
    <HStack gap={4} align="end" wrap="wrap">
      <Field disabled xstyle={widths.narrow}>
        <FieldLabel>Region</FieldLabel>
        <NativeSelect defaultValue="eu">
          <NativeSelectOption value="us">United States</NativeSelectOption>
          <NativeSelectOption value="eu">Europe</NativeSelectOption>
        </NativeSelect>
      </Field>
      <NativeSelect aria-label="Region" defaultValue="us" disabled>
        <NativeSelectOption value="us">United States</NativeSelectOption>
        <NativeSelectOption value="eu">Europe</NativeSelectOption>
      </NativeSelect>
    </HStack>
  )
}
