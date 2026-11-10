import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { ButtonGroup } from "@ui/base/button-group"
import { Input } from "@ui/base/input"
import { CopyIcon } from "@phosphor-icons/react/dist/csr/Copy"

const styles = stylex.create({
  group: { width: "100%", maxWidth: "20rem" },
  input: {
    flexGrow: 1,
    minWidth: 0,
    borderStartEndRadius: 0,
    borderEndEndRadius: 0,
    borderInlineEndWidth: 0,
  },
})

export default function InputButtonGroup() {
  return (
    <ButtonGroup xstyle={styles.group} aria-label="Invite link">
      <Input
        readOnly
        defaultValue="https://carbon.style/invite/8fa2"
        aria-label="Invite link"
        xstyle={styles.input}
      />
      <Button variant="outline" size="icon" aria-label="Copy link">
        <CopyIcon aria-hidden="true" />
      </Button>
    </ButtonGroup>
  )
}
