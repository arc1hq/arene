import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@ui/base/native-select"

const timezones = [
  { label: "Americas", items: ["New York", "Chicago", "Los Angeles", "São Paulo"] },
  { label: "Europe", items: ["London", "Paris", "Berlin", "Madrid"] },
  { label: "Asia/Pacific", items: ["Tokyo", "Singapore", "Dubai", "Sydney"] },
]

export default function NativeSelectGroups() {
  return (
    <NativeSelect aria-label="Timezone" defaultValue="London">
      {timezones.map((group) => (
        <NativeSelectOptGroup key={group.label} label={group.label}>
          {group.items.map((city) => (
            <NativeSelectOption key={city} value={city}>
              {city}
            </NativeSelectOption>
          ))}
        </NativeSelectOptGroup>
      ))}
    </NativeSelect>
  )
}
