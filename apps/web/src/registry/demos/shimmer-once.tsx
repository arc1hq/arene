"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { VStack } from "@ui/base/stack"
import { textStyles } from "@ui/base/text"
import { shimmerStyles } from "@ui/lib/shimmer"

const styles = stylex.create({
  reveal: { "--carbon-shimmer-duration": "1.1s" },
})

export default function ShimmerOnce() {
  const [run, setRun] = useState(0)

  return (
    <VStack align="center" gap={4}>
      <p
        key={run}
        {...stylex.props(
          textStyles.sizes.sm,
          textStyles.tones.muted,
          shimmerStyles.base,
          shimmerStyles.once,
          styles.reveal,
        )}
      >
        Response generated.
      </p>
      <Button variant="outline" size="sm" onClick={() => setRun((value) => value + 1)}>
        Replay
      </Button>
    </VStack>
  )
}
