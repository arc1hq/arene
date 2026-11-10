/* oxlint-disable jsx-a11y/prefer-tag-over-role */
import * as stylex from "@stylexjs/stylex"
import { spinnerStyles } from "@ui/base/spinner"
import { HStack } from "@ui/base/stack"
import { SpinnerIcon } from "@phosphor-icons/react/dist/csr/Spinner"
import { SpinnerGapIcon } from "@phosphor-icons/react/dist/csr/SpinnerGap"
import { ArrowsClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowsClockwise"

export default function SpinnerCustom() {
  return (
    <HStack align="center" gap={6}>
      <SpinnerIcon role="status" aria-label="Loading" {...stylex.props(spinnerStyles.base)} />
      <SpinnerGapIcon role="status" aria-label="Loading" {...stylex.props(spinnerStyles.base)} />
      <ArrowsClockwiseIcon
        role="status"
        aria-label="Loading"
        {...stylex.props(spinnerStyles.base)}
      />
    </HStack>
  )
}
