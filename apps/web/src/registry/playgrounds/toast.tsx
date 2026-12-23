import { Button } from "@ui/base/button"
import { toast } from "@ui/base/toast"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./toast.controls"

export default function ToastPlayground({
  type,
  title,
  description,
  actionProps,
}: PlaygroundValues<typeof controls>) {
  function showToast() {
    const id = toast.add({
      type: type === "none" ? undefined : type,
      title: title || undefined,
      description: description || undefined,
      actionProps: actionProps
        ? {
            children: "Undo",
            onClick() {
              toast.close(id)
            },
          }
        : undefined,
    })
  }

  return (
    <Button variant="outline" onClick={showToast}>
      Show toast
    </Button>
  )
}
