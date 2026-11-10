import { useId } from "react"
import type { SVGProps } from "react"

export default function CarbonLogo({ className, ...props }: SVGProps<SVGSVGElement>) {
  const maskId = useId()

  return (
    <svg
      {...props}
      viewBox="0 0 256 256"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      className={className}
    >
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="256" height="256">
        <rect width="256" height="256" fill="#fff" />
        <path
          d="M198 128L163 67.378L93 67.378L58 128L93 188.622L163 188.622Z"
          fill="none"
          stroke="#000"
          strokeWidth="38"
          strokeLinecap="round"
          pathLength="420"
          strokeDasharray="32 388"
          strokeDashoffset="401"
        />
      </mask>
      <path
        d="M250 128L189 22.345L67 22.345L6 128L67 233.655L189 233.655Z"
        mask={`url(#${maskId})`}
      />
    </svg>
  )
}
