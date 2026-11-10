import * as stylex from "@stylexjs/stylex"
import { Alert, AlertDescription, AlertTitle } from "@ui/base/alert"
import { CheckCircleIcon } from "@phosphor-icons/react/dist/csr/CheckCircle"

const styles = stylex.create({
  alert: { maxWidth: "28rem" },
})

export default function AlertBasic() {
  return (
    <Alert xstyle={styles.alert}>
      <CheckCircleIcon aria-hidden="true" />
      <AlertTitle>Account updated successfully</AlertTitle>
      <AlertDescription>
        Your profile information has been saved. Changes will be reflected immediately.
      </AlertDescription>
    </Alert>
  )
}
