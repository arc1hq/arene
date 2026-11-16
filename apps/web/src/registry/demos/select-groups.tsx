import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@ui/base/select"
import { widths } from "@ui/theme/widths"

const metals = [
  { label: "Lithium", value: "lithium" },
  { label: "Sodium", value: "sodium" },
  { label: "Iron", value: "iron" },
]

const nonmetals = [
  { label: "Carbon", value: "carbon" },
  { label: "Nitrogen", value: "nitrogen" },
  { label: "Oxygen", value: "oxygen" },
]

const items = [{ label: "Select an element", value: null }, ...metals, ...nonmetals]

export default function SelectGroups() {
  return (
    <Select items={items}>
      <SelectTrigger xstyle={widths.narrow} aria-label="Element">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Metals</SelectLabel>
          {metals.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Nonmetals</SelectLabel>
          {nonmetals.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
