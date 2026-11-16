import { Alert, AlertDescription, AlertTitle } from "@ui/base/alert"
import { VStack } from "@ui/base/stack"
import { CheckCircleIcon } from "@phosphor-icons/react/dist/csr/CheckCircle"
import { InfoIcon } from "@phosphor-icons/react/dist/csr/Info"
import { widths } from "@ui/theme/widths"

export default function AlertDemo() {
  return (
    <VStack gap={4} xstyle={widths.md}>
      <Alert variant="success">
        <CheckCircleIcon aria-hidden="true" />
        <AlertTitle>Invoice paid</AlertTitle>
        <AlertDescription>
          We charged $29.99 to your card and sent the receipt to your billing email.
        </AlertDescription>
      </Alert>
      <Alert variant="info">
        <InfoIcon aria-hidden="true" />
        <AlertTitle>Version history is here</AlertTitle>
        <AlertDescription>
          Open any document and choose History to restore an earlier draft.
        </AlertDescription>
      </Alert>
    </VStack>
  )
}
