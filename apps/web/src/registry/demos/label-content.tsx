import { Badge } from "@ui/base/badge"
import { Input } from "@ui/base/input"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"
import { LockSimpleIcon } from "@phosphor-icons/react/dist/csr/LockSimple"
import { widths } from "@ui/theme/widths"

export default function LabelContent() {
  return (
    <VStack gap={2} xstyle={widths.xs}>
      <Label htmlFor="label-content-secret">
        <LockSimpleIcon aria-hidden="true" />
        Signing secret
        <Badge variant="secondary">Recommended</Badge>
      </Label>
      <Input id="label-content-secret" type="password" placeholder="whsec_..." />
    </VStack>
  )
}
