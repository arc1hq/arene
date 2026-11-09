/* oxlint-disable jsx-a11y/prefer-tag-over-role */
import * as stylex from "@stylexjs/stylex"
import { spinnerStyles } from "@ui/base/spinner"
import { HStack } from "@ui/base/stack"
import { Loader, LoaderPinwheel, RefreshCw } from "lucide-react"

export default function SpinnerCustom() {
  return (
    <HStack align="center" gap={6}>
      <Loader role="status" aria-label="Loading" {...stylex.props(spinnerStyles.base)} />
      <LoaderPinwheel role="status" aria-label="Loading" {...stylex.props(spinnerStyles.base)} />
      <RefreshCw role="status" aria-label="Loading" {...stylex.props(spinnerStyles.base)} />
    </HStack>
  )
}
