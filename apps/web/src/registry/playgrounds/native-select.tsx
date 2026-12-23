import { NativeSelect, NativeSelectOption } from "@ui/base/native-select"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./native-select.controls"

export default function NativeSelectPlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <NativeSelect aria-label="Status" defaultValue="" {...props}>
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
