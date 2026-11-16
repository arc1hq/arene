import { Button } from "@ui/base/button"
import { toast } from "@ui/base/toast"

export default function ToastPromise() {
  function showToast() {
    toast.promise(
      new Promise<{ name: string }>((resolve) => {
        window.setTimeout(() => resolve({ name: "Page" }), 2000)
      }),
      {
        loading: "Publishing page…",
        success: (data) => `${data.name} published.`,
        error: "Could not publish page.",
      },
    )
  }

  return (
    <Button variant="outline" onClick={showToast}>
      Publish page
    </Button>
  )
}
