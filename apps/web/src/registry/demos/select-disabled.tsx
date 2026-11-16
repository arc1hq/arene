import { Field, FieldLabel } from "@ui/base/field"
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
  { label: "Nitrogen", value: "nitrogen", disabled: true },
  { label: "Oxygen", value: "oxygen" },
]

export default function SelectDisabled() {
  return (
    <HStack gap={4} align="center" wrap="wrap">
      <Field disabled>
        <FieldLabel>Element</FieldLabel>
        <Select items={items}>
          <SelectTrigger xstyle={widths.narrow} aria-label="Element">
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
      </Field>
      <Select items={items}>
        <SelectTrigger xstyle={widths.narrow} aria-label="Element">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value} disabled={item.disabled}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </HStack>
  )
}
