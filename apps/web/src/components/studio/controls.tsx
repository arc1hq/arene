import { useId, type ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { Field, FieldLabel, fieldStyles } from "@ui/base/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ui/base/select"
import { Slider } from "@ui/base/slider"
import { Switch } from "@ui/base/switch"
import { ToggleGroup, ToggleGroupItem } from "@ui/base/toggle-group"
import { leading, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  row: {
    display: "grid",
    gridTemplateColumns: `${space.s24} minmax(0, 1fr)`,
    alignItems: "center",
    columnGap: space.s3,
    minHeight: space.s8,
  },
  slider: { display: "flex", alignItems: "center", gap: space.s3 },
  value: {
    minWidth: space.s12,
    textAlign: "end",
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontVariantNumeric: "tabular-nums",
  },
  full: { width: "100%" },
  select: { display: "flex", alignItems: "center", gap: space.s1, minWidth: 0 },
  segment: { flexGrow: 1, flexBasis: 0, minWidth: 0 },
  option: { display: "flex", alignItems: "center", gap: space.s2, minWidth: 0 },
})

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Field xstyle={styles.row}>
      <FieldLabel xstyle={fieldStyles.description}>{label}</FieldLabel>
      {children}
    </Field>
  )
}

export function SliderRow({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  label: string
  value: number
  display: ReactNode
  min: number
  max: number
  step: number
  onChange: (value: number) => void
}) {
  return (
    <Row label={label}>
      <div {...stylex.props(styles.slider)}>
        <Slider
          value={value}
          min={min}
          max={max}
          step={step}
          onValueChange={(next) => onChange(next as number)}
        />
        <span {...stylex.props(styles.value)}>{display}</span>
      </div>
    </Row>
  )
}

type Option<Value> = { value: Value; label: string; glyph?: ReactNode }

export function SelectRow<Value>({
  label,
  value,
  options,
  onChange,
  action,
}: {
  label: string
  value: Value
  options: Option<Value>[]
  onChange: (value: Value) => void
  action?: ReactNode
}) {
  const content = (option: Option<Value> | undefined) =>
    option && (
      <span {...stylex.props(styles.option)}>
        {option.glyph}
        {option.label}
      </span>
    )
  return (
    <Row label={label}>
      <div {...stylex.props(styles.select)}>
        <Select
          items={options}
          value={value}
          onValueChange={(next) => next !== null && onChange(next)}
        >
          <SelectTrigger xstyle={styles.full}>
            <SelectValue>
              {(current: Value) => content(options.find((option) => option.value === current))}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {options.map((option) => (
                <SelectItem key={option.label} value={option.value}>
                  {content(option)}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        {action}
      </div>
    </Row>
  )
}

export function SegmentRow<Value extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: Value
  options: { value: Value; label: ReactNode; name?: string }[]
  onChange: (value: Value) => void
}) {
  const id = useId()
  return (
    <div {...stylex.props(styles.row)}>
      <span id={id} {...stylex.props(fieldStyles.description)}>
        {label}
      </span>
      <ToggleGroup
        aria-labelledby={id}
        spacing={0}
        size="sm"
        value={[value]}
        onValueChange={(next) => next[0] && onChange(next[0] as Value)}
        xstyle={styles.full}
      >
        {options.map((option) => (
          <ToggleGroupItem
            key={option.value}
            value={option.value}
            aria-label={option.name}
            xstyle={styles.segment}
          >
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}

export function SwitchRow({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <Row label={label}>
      <Switch checked={checked} onCheckedChange={onChange} />
    </Row>
  )
}
