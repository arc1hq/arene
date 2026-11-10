import * as stylex from "@stylexjs/stylex"
import { Alert, AlertDescription, AlertTitle } from "@ui/base/alert"
import { VStack } from "@ui/base/stack"
import { CircleAlert, CircleCheck, Info, NotebookPen, TriangleAlert } from "lucide-react"

const styles = stylex.create({
  stack: { width: "100%", maxWidth: "28rem" },
})

export default function AlertVariants() {
  return (
    <VStack gap={3} xstyle={styles.stack}>
      <Alert>
        <NotebookPen />
        <AlertTitle>Drafts save automatically</AlertTitle>
        <AlertDescription>Changes are kept for 30 days before they are discarded.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <Info />
        <AlertTitle>Maintenance on Sunday</AlertTitle>
        <AlertDescription>
          The dashboard will be read-only from 02:00 to 03:00 UTC.
        </AlertDescription>
      </Alert>
      <Alert variant="success">
        <CircleCheck />
        <AlertTitle>Domain verified</AlertTitle>
        <AlertDescription>Email from acme.com will now be delivered.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <TriangleAlert />
        <AlertTitle>Your trial ends in 3 days</AlertTitle>
        <AlertDescription>Add a payment method to keep your projects running.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <CircleAlert />
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>Check your payment method and try again.</AlertDescription>
      </Alert>
    </VStack>
  )
}
