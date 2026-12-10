import { NativeSelect, NativeSelectOption } from "@ui/base/native-select"

export default function NativeSelectDemo() {
  return (
    <NativeSelect aria-label="Status" defaultValue="">
      <NativeSelectOption value="" disabled>
        Select a status
      </NativeSelectOption>
      <NativeSelectOption value="todo">Todo</NativeSelectOption>
      <NativeSelectOption value="in-progress">In progress</NativeSelectOption>
      <NativeSelectOption value="done">Done</NativeSelectOption>
      <NativeSelectOption value="cancelled">Cancelled</NativeSelectOption>
    </NativeSelect>
  )
}
