/* oxlint-disable jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label */
"use client"

import { useState } from "react"
import { Marker, MarkerContent, MarkerIcon } from "@ui/base/marker"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowCounterClockwise"
import { GitPullRequestIcon } from "@phosphor-icons/react/dist/csr/GitPullRequest"

export default function MarkerLinkButton() {
  const [reverted, setReverted] = useState(false)

  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Marker render={<a href="#links-and-buttons" />}>
        <MarkerIcon>
          <GitPullRequestIcon />
        </MarkerIcon>
        <MarkerContent>Open pull request #128</MarkerContent>
      </Marker>
      <Marker render={<button type="button" onClick={() => setReverted((value) => !value)} />}>
        <MarkerIcon>
          <ArrowCounterClockwiseIcon />
        </MarkerIcon>
        <MarkerContent>{reverted ? "Edit undone. Redo" : "Undo this edit"}</MarkerContent>
      </Marker>
    </VStack>
  )
}
