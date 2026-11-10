import { Button } from "@ui/base/button"
import { HStack } from "@ui/base/stack"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight"
import { GitBranchIcon } from "@phosphor-icons/react/dist/csr/GitBranch"

export default function ButtonWithIcon() {
  return (
    <HStack align="center" gap={2} wrap="wrap">
      <Button variant="outline" iconPosition="start">
        <GitBranchIcon aria-hidden="true" />
        New branch
      </Button>
      <Button iconPosition="end">
        Continue
        <ArrowRightIcon aria-hidden="true" />
      </Button>
    </HStack>
  )
}
