"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@ui/base/input-otp"
import { VStack } from "@ui/base/stack"
import { color, font, leading, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  readout: {
    color: color.mutedForeground,
    fontFamily: font.mono,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
})

export default function InputOTPControlled() {
  const [value, setValue] = useState("")

  return (
    <VStack gap={3} align="start">
      <InputOTP length={4} value={value} onValueChange={setValue} aria-label="Verification code">
        <InputOTPGroup>
          <InputOTPSlot />
          <InputOTPSlot />
          <InputOTPSlot />
          <InputOTPSlot />
        </InputOTPGroup>
      </InputOTP>
      <span {...stylex.props(styles.readout)}>{value === "" ? "empty" : value}</span>
    </VStack>
  )
}
