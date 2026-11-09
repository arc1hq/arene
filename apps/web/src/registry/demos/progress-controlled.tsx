"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { ButtonGroup } from "@ui/base/button-group"
import { Progress, ProgressLabel, ProgressValue } from "@ui/base/progress"
import { VStack } from "@ui/base/stack"

const styles = stylex.create({
  panel: { width: "100%", maxWidth: "24rem" },
  progress: { width: "100%" },
})

const clamp = (value: number) => Math.min(100, Math.max(0, value))

export default function ProgressControlled() {
  const [value, setValue] = useState(40)

  return (
    <VStack gap={4} align="start" xstyle={styles.panel}>
      <Progress value={value} xstyle={styles.progress}>
        <ProgressLabel>Transfer</ProgressLabel>
        <ProgressValue />
      </Progress>
      <ButtonGroup>
        <Button variant="outline" onClick={() => setValue(clamp(value - 10))}>
          -10
        </Button>
        <Button variant="outline" onClick={() => setValue(clamp(value + 10))}>
          +10
        </Button>
        <Button variant="outline" onClick={() => setValue(0)}>
          Reset
        </Button>
      </ButtonGroup>
    </VStack>
  )
}
