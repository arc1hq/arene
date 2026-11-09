import { InputOTP, InputOTPGroup, InputOTPSlot } from "@ui/base/input-otp"

export default function InputOTPMask() {
  return (
    <InputOTP length={6} mask defaultValue="428" aria-label="Verification code">
      <InputOTPGroup>
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
      </InputOTPGroup>
    </InputOTP>
  )
}
