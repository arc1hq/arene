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

const items = [
  { label: "Select an element", value: null },
  { label: "Hydrogen", value: "hydrogen" },
  { label: "Helium", value: "helium" },
  { label: "Carbon", value: "carbon" },
  { label: "Nitrogen", value: "nitrogen" },
  { label: "Oxygen", value: "oxygen" },
]

export default function SelectDemo() {
  return (
    <Select items={items}>
      <SelectTrigger xstyle={widths.narrow} aria-label="Element">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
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
