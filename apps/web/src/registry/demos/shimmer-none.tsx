"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { VStack } from "@ui/base/stack"
import { textStyles } from "@ui/base/text"
import { shimmerStyles } from "@ui/lib/shimmer"

export default function ShimmerNone() {
  const [done, setDone] = useState(false)

  return (
    <VStack align="center" gap={4}>
      <p
        {...stylex.props(
          textStyles.sizes.sm,
          textStyles.tones.muted,
          shimmerStyles.base,
          done && shimmerStyles.none,
        )}
      >
        {done ? "Response generated." : "Generating response…"}
      </p>
      <Button variant="outline" size="sm" onClick={() => setDone((value) => !value)}>
        {done ? "Restart" : "Finish"}
      </Button>
    </VStack>
  )
}
