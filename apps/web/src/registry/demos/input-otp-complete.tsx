"use client"

import { useState } from "react"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@ui/base/input-otp"
import { VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"

export default function InputOTPComplete() {
  const [status, setStatus] = useState("Waiting for 4 digits")

  return (
    <VStack gap={3} align="start">
      <InputOTP
        length={4}
        onValueComplete={(value) => setStatus(`Verifying ${value}`)}
        aria-label="Verification code"
      >
        <InputOTPGroup>
          <InputOTPSlot />
          <InputOTPSlot />
          <InputOTPSlot />
          <InputOTPSlot />
        </InputOTPGroup>
      </InputOTP>
      <Text aria-live="polite" size="sm" tone="muted">
        {status}
      </Text>
    </VStack>
  )
}
