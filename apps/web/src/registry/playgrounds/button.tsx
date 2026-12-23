import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight"
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus"
import { Button } from "@ui/base/button"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./button.controls"

export default function ButtonPlayground({
  iconPosition,
  ...props
}: PlaygroundValues<typeof controls>) {
  return (
    <Button {...props} iconPosition={iconPosition === "none" ? undefined : iconPosition}>
      {iconPosition === "start" && <PlusIcon aria-hidden="true" />}
      {iconPosition === "start" ? "New project" : "Continue"}
      {iconPosition === "end" && <ArrowRightIcon aria-hidden="true" />}
    </Button>
  )
}
