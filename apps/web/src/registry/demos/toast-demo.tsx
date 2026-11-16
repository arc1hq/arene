import { Button } from "@ui/base/button"
import { toast } from "@ui/base/toast"

export default function ToastDemo() {
  function showToast() {
    const id = toast.add({
      title: "Page published",
      description: "Monday, March 9 at 9:41 AM",
      actionProps: {
        children: "Undo",
        onClick() {
          toast.close(id)
        },
      },
    })
  }

  return (
    <Button variant="outline" onClick={showToast}>
      Show toast
    </Button>
  )
}
