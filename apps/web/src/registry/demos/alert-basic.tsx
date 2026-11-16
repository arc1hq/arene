import * as stylex from "@stylexjs/stylex"
import { Alert, AlertDescription, AlertTitle } from "@ui/base/alert"
import { CheckCircleIcon } from "@phosphor-icons/react/dist/csr/CheckCircle"
import { width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  alert: { maxWidth: width.md },
})

export default function AlertBasic() {
  return (
    <Alert xstyle={styles.alert}>
      <CheckCircleIcon aria-hidden="true" />
      <AlertTitle>Preferences saved</AlertTitle>
      <AlertDescription>
        Your notification settings now apply to every project in this workspace.
      </AlertDescription>
    </Alert>
  )
}
