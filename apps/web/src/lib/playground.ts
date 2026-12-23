type Condition = { when?: (values: Record<string, unknown>) => boolean }

type ChoiceControl<Option extends string = string> = Condition & {
  type: "choice"
  options: readonly Option[]
  initial: Option
  fallback?: Option
}

type ToggleControl = Condition & { type: "toggle"; initial: boolean; fallback: boolean }

type RangeControl = Condition & {
  type: "range"
  min: number
  max: number
  step: number
  initial: number
  fallback?: number
}

type TextControl = Condition & { type: "text"; initial: string; fallback?: string }

export type Control = ChoiceControl | ToggleControl | RangeControl | TextControl

type Controls = Record<string, Control>

type ValueOf<C> =
  C extends ChoiceControl<infer Option>
    ? Option
    : C extends ToggleControl
      ? boolean
      : C extends RangeControl
        ? number
        : string

type Values<C extends Controls> = { [Name in keyof C]: ValueOf<C[Name]> }

export type Playground<C extends Controls = Controls> = {
  controls: C
  code: (props: Partial<Values<C>>, values: Values<C>) => string
}

export type PlaygroundValues<P> = P extends Playground<infer C> ? Values<C> : never

export function choice<const Option extends string>(
  options: readonly Option[],
  { initial, fallback, when }: { initial?: Option; fallback?: Option } & Condition = {},
): ChoiceControl<Option> {
  const start = initial ?? fallback ?? options[0]
  if (start === undefined) throw new Error("choice() needs at least one option")
  return { type: "choice", options, initial: start, fallback, when }
}

export function toggle({
  fallback = false,
  initial = fallback,
  when,
}: { initial?: boolean; fallback?: boolean } & Condition = {}): ToggleControl {
  return { type: "toggle", initial, fallback, when }
}

export const range = (options: Omit<RangeControl, "type">): RangeControl => ({
  type: "range",
  ...options,
})

export const text = (
  initial: string,
  options: Omit<TextControl, "type" | "initial"> = {},
): TextControl => ({ type: "text", initial, ...options })

export const definePlayground = <C extends Controls>(playground: Playground<C>) => playground

export const initialValues = ({ controls }: Playground): Record<string, unknown> =>
  Object.fromEntries(Object.entries(controls).map(([name, control]) => [name, control.initial]))

const isActive = (control: Control, values: Record<string, unknown>) =>
  control.when?.(values) ?? true

export const activeValues = ({ controls }: Playground, values: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(controls).map(([name, control]) => [
      name,
      isActive(control, values) ? values[name] : (control.fallback ?? control.initial),
    ]),
  )

export function playgroundCode(playground: Playground, values: Record<string, unknown>) {
  const props = Object.fromEntries(
    Object.entries(playground.controls)
      .filter(([name, control]) => values[name] !== control.fallback && isActive(control, values))
      .map(([name]) => [name, values[name]]),
  )
  return playground.code(props as never, values as never)
}

type Expression = { code: string }
type Prop = string | number | boolean | undefined | Expression
type Child = string | false | undefined

const PRINT_WIDTH = 80

export const expr = (code: string): Expression => ({ code })

const indent = (code: string) => code.replace(/^(?=.)/gm, "  ")

function attribute(name: string, value: Exclude<Prop, undefined>) {
  if (value === true) return name
  if (typeof value === "string") {
    const literal = JSON.stringify(value)
    return literal === `"${value}"` && !value.includes("&")
      ? `${name}=${literal}`
      : `${name}={${literal}}`
  }
  return `${name}={${typeof value === "object" ? value.code : value}}`
}

export function jsx(name: string, props: Record<string, Prop> = {}, ...children: Child[]): string {
  const attributes = Object.entries(props).flatMap(([key, value]) =>
    value === undefined ? [] : [attribute(key, value)],
  )
  const content = children.filter((child): child is string => Boolean(child))
  const inline = [name, ...attributes].join(" ")
  const wraps = inline.length + 4 > PRINT_WIDTH || attributes.some((entry) => entry.includes("\n"))
  const open = wraps ? `${name}\n${indent(attributes.join("\n"))}\n` : inline

  if (content.length === 0) return wraps ? `<${open}/>` : `<${open} />`

  const single = `<${open}>${content.join("")}</${name}>`
  const flat = content.length === 1 && !single.includes("\n") && !content[0]?.startsWith("<")
  if (flat && single.length <= PRINT_WIDTH) return single
  return `<${open}>\n${indent(content.join("\n"))}\n</${name}>`
}

type Import = string | false | undefined

const named = (source: string, names: Import[]) => {
  const list = names.filter(Boolean)
  if (list.length === 0) return undefined
  const line = `import { ${list.join(", ")} } from "${source}"`
  if (list.length === 1 || line.length <= PRINT_WIDTH) return line
  return `import {\n${indent(list.map((entry) => `${entry},`).join("\n"))}\n} from "${source}"`
}

export const ui = (file: string, ...names: Import[]) => named(`@/components/ui/${file}`, names)

export const from = (source: string, ...names: Import[]) => named(source, names)

export const icon = (name: string) =>
  named(`@phosphor-icons/react/dist/csr/${name}`, [`${name}Icon`])

export function snippet(imports: Import[], body: string, setup: Import[] = []) {
  const returned = body.includes("\n") ? `return (\n${indent(body)}\n)` : `return ${body}`
  const lines = setup.filter(Boolean).join("\n")
  const content = lines ? `${lines}\n\n${returned}` : returned
  return `${imports.filter(Boolean).join("\n")}\n\nexport function Example() {\n${indent(content)}\n}`
}
