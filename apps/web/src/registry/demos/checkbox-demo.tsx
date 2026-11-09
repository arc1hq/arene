import * as stylex from "@stylexjs/stylex"
import { Checkbox } from "@ui/base/checkbox"
import { Label } from "@ui/base/label"
import { HStack, VStack } from "@ui/base/stack"
import { color, leading, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  group: { width: "100%", maxWidth: "24rem" },
  description: {
    color: color.mutedForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 400,
  },
})

export default function CheckboxDemo() {
  return (
    <VStack gap={6} xstyle={styles.group}>
      <HStack gap={2} align="center">
        <Checkbox id="terms-checkbox" name="terms-checkbox" />
        <Label htmlFor="terms-checkbox">Accept terms and conditions</Label>
      </HStack>
      <HStack gap={2} align="start">
        <Checkbox id="terms-checkbox-2" name="terms-checkbox-2" defaultChecked />
        <VStack gap={1}>
          <Label htmlFor="terms-checkbox-2">Accept terms and conditions</Label>
          <span {...stylex.props(styles.description)}>
            By clicking this checkbox, you agree to the terms.
          </span>
        </VStack>
      </HStack>
      <HStack gap={2} align="center">
        <Checkbox id="toggle-checkbox" name="toggle-checkbox" disabled />
        <Label htmlFor="toggle-checkbox" disabled>
          Enable notifications
        </Label>
      </HStack>
      <Label>
        <Checkbox name="toggle-checkbox-2" />
        <VStack gap={1}>
          <span>Enable notifications</span>
          <span {...stylex.props(styles.description)}>
            You can enable or disable notifications at any time.
          </span>
        </VStack>
      </Label>
    </VStack>
  )
}
