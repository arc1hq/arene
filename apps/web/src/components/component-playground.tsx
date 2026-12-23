import {
  useId,
  useMemo,
  useState,
  type ComponentType,
  type CSSProperties,
  type ReactNode,
} from "react"
import * as stylex from "@stylexjs/stylex"
import { clsx } from "clsx"
import { CodeBlock } from "@ui/base/code-block"
import { Input } from "@ui/base/input"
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
import { states } from "@ui/theme/states"
import { color, leading, line, space, text, width } from "@ui/theme/tokens.stylex"
import { FoldableCode } from "@/components/foldable-code"
import { HighlightedPre } from "@/components/highlighted-pre"
import { previewAlignments, previewStyles } from "@/components/preview-styles"
import {
  activeValues,
  initialValues,
  playgroundCode,
  type Control,
  type Playground,
} from "@/lib/playground"
import { useHighlighter } from "@/lib/use-highlighter"

const SEGMENTED_OPTIONS = 4
const SEGMENTED_CHARACTERS = 24
const UNFOLDED_LINES = 6

const controlRadius = `calc(var(--arene-tray-radius) - var(--arene-tray-inset) - ${space.s1_5})`

const styles = stylex.create({
  props: { minWidth: 0 },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    columnGap: space.s4,
    rowGap: space.s1_5,
    minHeight: "2.75rem",
    paddingBlock: space.s1,
    paddingInlineStart: space.s4,
    paddingInlineEnd: "5px",
    borderBlockStartWidth: { default: line.hairline, ":first-child": 0 },
    borderBlockStartStyle: "solid",
  },
  rowRange: { paddingInlineEnd: space.s4 },
  label: { color: color.foreground, fontSize: text.sm, lineHeight: leading.sm },
  segment: { fontSize: text.sm, lineHeight: leading.sm },
  segments: { borderRadius: controlRadius, "--arene-well-radius": controlRadius },
  control: { width: width.narrow, borderRadius: controlRadius },
  range: { display: "flex", alignItems: "center", gap: space.s3, width: width.narrow },
  value: {
    minWidth: space.s8,
    textAlign: "end",
    color: color.mutedForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontVariantNumeric: "tabular-nums",
  },
})

type ControlProps<C extends Control> = {
  control: C
  value: C["initial"]
  labelId: string
  onChange: (value: C["initial"]) => void
}

function ChoiceInput({
  control,
  value,
  labelId,
  onChange,
}: ControlProps<Extract<Control, { type: "choice" }>>) {
  const { options } = control
  const segmented =
    options.length <= SEGMENTED_OPTIONS && options.join("").length <= SEGMENTED_CHARACTERS

  if (segmented) {
    return (
      <ToggleGroup
        aria-labelledby={labelId}
        spacing={0}
        size="sm"
        value={[value]}
        onValueChange={([next]) => next !== undefined && onChange(next)}
        xstyle={styles.segments}
      >
        {options.map((option) => (
          <ToggleGroupItem key={option} value={option} xstyle={styles.segment}>
            {option}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    )
  }

  return (
    <Select
      items={options.map((option) => ({ value: option, label: option }))}
      value={value}
      onValueChange={(next) => next !== null && onChange(next)}
    >
      <SelectTrigger aria-labelledby={labelId} xstyle={styles.control}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

function ControlInput({ control, value, labelId, onChange }: ControlProps<Control>) {
  switch (control.type) {
    case "choice":
      return (
        <ChoiceInput
          control={control}
          value={value as string}
          labelId={labelId}
          onChange={onChange}
        />
      )
    case "toggle":
      return (
        <Switch
          aria-labelledby={labelId}
          checked={value as boolean}
          onCheckedChange={(next) => onChange(next)}
        />
      )
    case "range":
      return (
        <div {...stylex.props(styles.range)}>
          <Slider
            aria-labelledby={labelId}
            value={value as number}
            min={control.min}
            max={control.max}
            step={control.step}
            onValueChange={(next) => onChange(next as number)}
          />
          <span {...stylex.props(styles.value)}>{value}</span>
        </div>
      )
    case "text":
      return (
        <Input
          aria-labelledby={labelId}
          value={value as string}
          onChange={(event) => onChange(event.target.value)}
          xstyle={styles.control}
        />
      )
  }
}

function LiveCode({ source, fallback }: { source: string; fallback: ReactNode }) {
  const highlight = useHighlighter()
  const result = useMemo(() => highlight?.(source, "tsx"), [highlight, source])
  if (highlight === undefined) return fallback
  return (
    <CodeBlock className="highlights" style={result?.style as CSSProperties}>
      <HighlightedPre source={source} html={result?.html} />
    </CodeBlock>
  )
}

export default function ComponentPlayground({
  component: Component,
  definition,
  align = "center",
  block = false,
  tall = false,
  children,
}: {
  name: string
  component?: ComponentType<Record<string, unknown>>
  definition?: Playground
  align?: keyof typeof previewAlignments
  block?: boolean
  tall?: boolean
  children?: ReactNode
}) {
  const id = useId()
  const [values, setValues] = useState<Record<string, unknown>>(() =>
    definition ? initialValues(definition) : {},
  )
  if (!Component || !definition) return null

  const source = playgroundCode(definition, values)
  const pristine = source === playgroundCode(definition, initialValues(definition))
  const cardSx = stylex.props(states.tray, states.trayStack, previewStyles.card)

  return (
    <div {...cardSx} className={clsx("not-typeset", cardSx.className)} data-playground>
      <div
        {...stylex.props(
          states.trayPanel,
          previewStyles.stage,
          previewAlignments[align],
          tall && previewStyles.tall,
          block && previewStyles.block,
        )}
        data-align={align}
      >
        <Component {...activeValues(definition, values)} />
      </div>

      <fieldset aria-label="Props" {...stylex.props(states.trayPanel, styles.props)}>
        {Object.entries(definition.controls).map(([name, control]) => {
          if (control.when && !control.when(values)) return null
          const labelId = `${id}-${name}`
          return (
            <div
              key={name}
              {...stylex.props(styles.row, control.type === "range" && styles.rowRange)}
            >
              <span id={labelId} {...stylex.props(styles.label)}>
                {name}
              </span>
              <ControlInput
                control={control}
                value={values[name] as Control["initial"]}
                labelId={labelId}
                onChange={(next) => setValues((current) => ({ ...current, [name]: next }))}
              />
            </div>
          )
        })}
      </fieldset>

      <FoldableCode startsFolded={source.split("\n").length > UNFOLDED_LINES}>
        {pristine ? children : <LiveCode source={source} fallback={children} />}
      </FoldableCode>
    </div>
  )
}
