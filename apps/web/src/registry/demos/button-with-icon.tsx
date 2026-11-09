import { Button } from "@ui/base/button"
import { HStack } from "@ui/base/stack"
import { ArrowRight, GitBranch } from "lucide-react"

export default function ButtonWithIcon() {
  return (
    <HStack align="center" gap={2} wrap="wrap">
      <Button variant="outline" iconPosition="start">
        <GitBranch />
        New branch
      </Button>
      <Button iconPosition="end">
        Continue
        <ArrowRight />
      </Button>
    </HStack>
  )
}
