import * as stylex from "@stylexjs/stylex"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@ui/base/alert"
import { Button } from "@ui/base/button"
import { width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  alert: { maxWidth: width.md },
})

export default function AlertActionDemo() {
  return (
    <Alert xstyle={styles.alert}>
      <AlertTitle>Offline editing is available</AlertTitle>
      <AlertDescription>Turn it on to keep writing when your connection drops.</AlertDescription>
      <AlertAction>
        <Button size="xs">Enable</Button>
      </AlertAction>
    </Alert>
  )
}
