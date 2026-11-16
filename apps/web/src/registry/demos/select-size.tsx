import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ui/base/select"
import { HStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

const items = [
  { label: "Select an element", value: null },
  { label: "Hydrogen", value: "hydrogen" },
  { label: "Helium", value: "helium" },
  { label: "Carbon", value: "carbon" },
]

export default function SelectSize() {
  return (
    <HStack gap={4} align="center" wrap="wrap">
      <Select items={items}>
        <SelectTrigger size="sm" xstyle={widths.narrow} aria-label="Element">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <Select items={items}>
        <SelectTrigger size="default" xstyle={widths.narrow} aria-label="Element">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </HStack>
  )
}
