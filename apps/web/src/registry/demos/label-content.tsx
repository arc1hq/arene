import * as stylex from "@stylexjs/stylex"
import { Badge } from "@ui/base/badge"
import { Input } from "@ui/base/input"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"
import { LockSimpleIcon } from "@phosphor-icons/react/dist/csr/LockSimple"

const styles = stylex.create({
  field: { width: "100%", maxWidth: "20rem" },
})

export default function LabelContent() {
  return (
    <VStack gap={2} xstyle={styles.field}>
      <Label htmlFor="label-content-secret">
        <LockSimpleIcon aria-hidden="true" />
        Signing secret
        <Badge variant="secondary">Recommended</Badge>
      </Label>
      <Input id="label-content-secret" type="password" placeholder="whsec_..." />
    </VStack>
  )
}
