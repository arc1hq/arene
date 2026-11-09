import * as stylex from "@stylexjs/stylex"
import { Alert, AlertDescription, AlertTitle } from "@ui/base/alert"
import { color } from "@ui/theme/tokens.stylex"
import { TriangleAlert } from "lucide-react"

const styles = stylex.create({
  alert: {
    maxWidth: "28rem",
    borderColor: color.calloutWarnBorder,
    backgroundColor: color.calloutWarnBg,
    color: color.calloutWarnAccent,
    "--carbon-alert-description": color.calloutWarnAccent,
  },
})

export default function AlertColors() {
  return (
    <Alert xstyle={styles.alert}>
      <TriangleAlert />
      <AlertTitle>Your subscription will expire in 3 days.</AlertTitle>
      <AlertDescription>
        Renew now to avoid service interruption or upgrade to a paid plan to continue using the
        service.
      </AlertDescription>
    </Alert>
  )
}
