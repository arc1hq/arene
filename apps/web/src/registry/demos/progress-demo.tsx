"use client"

import { useEffect, useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Progress } from "@ui/base/progress"

const styles = stylex.create({
  progress: { width: "100%", maxWidth: "24rem" },
})

export default function ProgressDemo() {
  const [value, setValue] = useState(13)

  useEffect(() => {
    const timer = setTimeout(() => setValue(66), 500)
    return () => clearTimeout(timer)
  }, [])

  return <Progress value={value} xstyle={styles.progress} />
}
