import { NativeSelect, NativeSelectOption } from "@ui/base/native-select"
import { HStack } from "@ui/base/stack"

const sizes = ["sm", "default"] as const

export default function NativeSelectSize() {
  return (
    <HStack gap={4} align="center" wrap="wrap">
      {sizes.map((size) => (
        <NativeSelect key={size} size={size} aria-label={`Priority, ${size}`} defaultValue="medium">
          <NativeSelectOption value="low">Low</NativeSelectOption>
          <NativeSelectOption value="medium">Medium</NativeSelectOption>
          <NativeSelectOption value="high">High</NativeSelectOption>
        </NativeSelect>
      ))}
    </HStack>
  )
}
