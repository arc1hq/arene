import * as stylex from "@stylexjs/stylex"
import { Alert, AlertDescription, AlertTitle } from "@ui/base/alert"
import { CircleCheck } from "lucide-react"

const styles = stylex.create({
  alert: { maxWidth: "28rem" },
})

export default function AlertBasic() {
  return (
    <Alert xstyle={styles.alert}>
      <CircleCheck />
      <AlertTitle>Account updated successfully</AlertTitle>
      <AlertDescription>
        Your profile information has been saved. Changes will be reflected immediately.
      </AlertDescription>
    </Alert>
  )
}
