import * as stylex from "@stylexjs/stylex"
import { Input } from "@ui/base/input"

const styles = stylex.create({
  field: { width: "100%", maxWidth: "20rem" },
})

export default function InputBasic() {
  return <Input placeholder="Enter text" xstyle={styles.field} />
}
