import { Text } from "@ui/base/text"

export default function TextRender() {
  return (
    <Text render={<p />} tone="muted">
      Changes are saved automatically.
    </Text>
  )
}
