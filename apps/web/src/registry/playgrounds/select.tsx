import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@ui/base/select"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./select.controls"

const items = [
  { label: "Select an element", value: null },
  { label: "Hydrogen", value: "hydrogen" },
  { label: "Helium", value: "helium" },
  { label: "Arene", value: "arene" },
  { label: "Nitrogen", value: "nitrogen" },
  { label: "Oxygen", value: "oxygen" },
]

export default function SelectPlayground({
  size,
  disabled,
  "aria-invalid": invalid,
  alignItemWithTrigger,
  side,
}: PlaygroundValues<typeof controls>) {
  return (
    <Select items={items} disabled={disabled}>
      <SelectTrigger
        size={size}
        xstyle={widths.narrow}
        aria-label="Element"
        aria-invalid={invalid || undefined}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={alignItemWithTrigger} side={side}>
        <SelectGroup>
          <SelectLabel>Elements</SelectLabel>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
