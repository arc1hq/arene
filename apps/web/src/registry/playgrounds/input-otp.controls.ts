import { choice, definePlayground, jsx, snippet, toggle, ui } from "../../lib/playground"

const group = jsx(
  "InputOTPGroup",
  {},
  jsx("InputOTPSlot"),
  jsx("InputOTPSlot"),
  jsx("InputOTPSlot"),
)

export default definePlayground({
  controls: {
    size: choice(["default", "sm"], { fallback: "default" }),
    mask: toggle(),
    readOnly: toggle(),
    disabled: toggle(),
    invalid: toggle(),
  },
  code: (props) =>
    snippet(
      [ui("input-otp", "InputOTP", "InputOTPGroup", "InputOTPSeparator", "InputOTPSlot")],
      jsx(
        "InputOTP",
        { length: 6, defaultValue: "482915", "aria-label": "Verification code", ...props },
        group,
        jsx("InputOTPSeparator"),
        group,
      ),
    ),
})
