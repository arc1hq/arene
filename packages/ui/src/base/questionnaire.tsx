"use client"

import {
  Children,
  createContext,
  isValidElement,
  use,
  type ComponentProps,
  type JSXElementConstructor,
} from "react"
import { useRender } from "@base-ui/react/use-render"
import {
  Questionnaire as QuestionnairePrimitive,
  type QuestionnaireChoiceDefinition,
  type QuestionnaireInputType,
  type QuestionnaireItemDefinition,
  type QuestionnaireItemStatus,
  type QuestionnaireShortcutMode,
} from "@shadcn/react/questionnaire"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check"

import { Button, type ButtonSize, type ButtonVariant } from "@ui/base/button"
import { checkboxStyles } from "@ui/base/checkbox"
import { fieldStyles } from "@ui/base/field"
import { Input, inputStyles } from "@ui/base/input"
import { kbdStyles } from "@ui/base/kbd"
import { radioGroupStyles } from "@ui/base/radio-group"
import { useFocusVisible } from "@ui/lib/focus-visible"
import { states } from "@ui/theme/states"
import { color, leading, space, text } from "@ui/theme/tokens.stylex"

const QuestionnaireItemContext = createContext<{ described: boolean }>({ described: false })

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: space.s4,
    width: "100%",
    minWidth: 0,
  },
  progress: {
    width: "fit-content",
    minHeight: "1lh",
    color: color.mutedForeground,
    fontSize: text.xs,
    lineHeight: leading.xs,
    fontWeight: 500,
  },
  item: {
    display: "flex",
    flexDirection: "column",
    gap: space.s4,
    minWidth: 0,
    outlineStyle: "none",
  },
  title: {
    color: color.foreground,
    fontSize: text.base,
    lineHeight: leading.base,
    fontWeight: 500,
    textWrap: "pretty",
  },
  titleAlone: { marginBlockEnd: space.s4 },
  titleDescribed: { marginBlockEnd: space.s1 },
  description: {
    color: color.mutedForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    textWrap: "pretty",
  },
  choices: {
    display: "grid",
    gap: space.s2,
    minWidth: 0,
  },
  choice: {
    position: "relative",
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-start",
    columnGap: space.s3,
    paddingInline: space.s3,
    color: color.foreground,
    textAlign: "start",
    userSelect: "none",
  },
  choiceBox: {
    marginBlock: space.s0_5,
    borderColor: "var(--arene-border-color)",
  },
  label: {
    display: "flex",
    flexDirection: "column",
    gap: space.s0_5,
    flexGrow: 1,
    minWidth: 0,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
  choiceDescription: { color: color.mutedForeground },
  actions: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) auto auto",
    alignItems: "center",
    gap: space.s2,
    width: "100%",
  },
  previous: { gridColumnStart: "1", gridRowStart: "1", justifySelf: "start" },
  skip: { gridColumnStart: "2", gridRowStart: "1", justifySelf: "end" },
  next: { gridColumnStart: "3", gridRowStart: "1", justifySelf: "end" },
})

const questionnaireStyles = {
  base: styles.root,
  progress: styles.progress,
  item: styles.item,
  title: styles.title,
  description: styles.description,
  choices: styles.choices,
  choice: [fieldStyles.card, styles.choice],
  choiceChecked: fieldStyles.cardChecked,
  choiceFocused: fieldStyles.cardFocused,
  choiceLabel: styles.label,
  choiceDescription: styles.choiceDescription,
  input: inputStyles.base,
  error: fieldStyles.error,
  actions: styles.actions,
}

type Overrides = { xstyle?: StyleXStyles; className?: string }

type PartState<Part> =
  Part extends JSXElementConstructor<infer Props>
    ? Props extends { render?: infer Render }
      ? Render extends (props: never, state: infer State) => unknown
        ? State
        : never
      : never
    : never

type QuestionnaireChoiceState = PartState<typeof QuestionnairePrimitive.Choice>
type QuestionnaireInputState = PartState<typeof QuestionnairePrimitive.Input>
type QuestionnaireNavigationState = PartState<typeof QuestionnairePrimitive.Next>

const choiceControls = {
  checkbox: { control: checkboxStyles, box: checkboxStyles.base, glyph: <CheckIcon /> },
  radio: { control: radioGroupStyles, box: radioGroupStyles.item, glyph: null },
}

function ChoiceHost({ render, ref, ...props }: useRender.ComponentProps<"label">) {
  return useRender({ defaultTagName: "label", render, ref, props })
}

function bindState<State>(
  render: useRender.RenderProp<State> | undefined,
  state: State,
): useRender.RenderProp<unknown> | undefined {
  return typeof render === "function" ? (props) => render(props, state) : render
}

type QuestionnaireProps = Omit<ComponentProps<typeof QuestionnairePrimitive.Root>, "className"> &
  Overrides

function Questionnaire({ xstyle, className, style, ...props }: QuestionnaireProps) {
  const sx = stylex.props(styles.root, xstyle)
  return (
    <QuestionnairePrimitive.Root
      data-slot="questionnaire"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type QuestionnaireProgressProps = Omit<
  ComponentProps<typeof QuestionnairePrimitive.Progress>,
  "className"
> &
  Overrides

function QuestionnaireProgress({ xstyle, className, style, ...props }: QuestionnaireProgressProps) {
  const sx = stylex.props(styles.progress, xstyle)
  return (
    <QuestionnairePrimitive.Progress
      data-slot="questionnaire-progress"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type QuestionnaireItemProps = Omit<
  ComponentProps<typeof QuestionnairePrimitive.Item>,
  "className"
> &
  Overrides

function QuestionnaireItem({
  xstyle,
  className,
  style,
  children,
  ...props
}: QuestionnaireItemProps) {
  const described = Children.toArray(children).some(
    (child) => isValidElement(child) && child.type === QuestionnaireDescription,
  )
  const sx = stylex.props(styles.item, xstyle)
  return (
    <QuestionnaireItemContext value={{ described }}>
      <QuestionnairePrimitive.Item
        data-slot="questionnaire-item"
        {...sx}
        {...props}
        className={clsx(sx.className, className)}
        style={{ ...sx.style, ...style }}
      >
        {children}
      </QuestionnairePrimitive.Item>
    </QuestionnaireItemContext>
  )
}

type QuestionnaireTitleProps = Omit<
  ComponentProps<typeof QuestionnairePrimitive.Title>,
  "className"
> &
  Overrides

function QuestionnaireTitle({ xstyle, className, style, ...props }: QuestionnaireTitleProps) {
  const { described } = use(QuestionnaireItemContext)
  const sx = stylex.props(
    styles.title,
    described ? styles.titleDescribed : styles.titleAlone,
    xstyle,
  )
  return (
    <QuestionnairePrimitive.Title
      data-slot="questionnaire-title"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type QuestionnaireDescriptionProps = Omit<
  ComponentProps<typeof QuestionnairePrimitive.Description>,
  "className"
> &
  Overrides

function QuestionnaireDescription({
  xstyle,
  className,
  style,
  ...props
}: QuestionnaireDescriptionProps) {
  const sx = stylex.props(styles.description, xstyle)
  return (
    <QuestionnairePrimitive.Description
      data-slot="questionnaire-description"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type QuestionnaireChoicesProps = Omit<
  ComponentProps<typeof QuestionnairePrimitive.Choices>,
  "className"
> &
  Overrides

function QuestionnaireChoices({ xstyle, className, style, ...props }: QuestionnaireChoicesProps) {
  const sx = stylex.props(styles.choices, xstyle)
  return (
    <QuestionnairePrimitive.Choices
      data-slot="questionnaire-choices"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type QuestionnaireChoiceProps = Omit<
  ComponentProps<typeof QuestionnairePrimitive.Choice>,
  "className" | "render"
> &
  Overrides & {
    render?: useRender.ComponentProps<"label", QuestionnaireChoiceState>["render"]
  }

function QuestionnaireChoice({
  render,
  xstyle,
  className,
  style,
  children,
  onFocus,
  onBlur,
  ...props
}: QuestionnaireChoiceProps) {
  const { focusVisible, focusProps } = useFocusVisible({ onFocus, onBlur })
  return (
    <QuestionnairePrimitive.Choice
      data-slot="questionnaire-choice"
      {...props}
      {...focusProps}
      render={(choiceProps, state) => {
        const sx = stylex.props(
          fieldStyles.card,
          styles.choice,
          state.checked && fieldStyles.cardChecked,
          focusVisible && fieldStyles.cardFocused,
          state.disabled && states.disabled,
          xstyle,
        )
        return (
          <ChoiceHost
            {...choiceProps}
            render={bindState(render, state)}
            className={clsx(sx.className, className)}
            style={{ ...sx.style, ...style }}
          />
        )
      }}
    >
      <QuestionnairePrimitive.ChoiceInput
        {...stylex.props(states.srOnly)}
        render={(inputProps, state) => (
          <>
            <input {...inputProps} />
            <ChoiceIndicator {...state} />
          </>
        )}
      />
      <QuestionnairePrimitive.ChoiceLabel {...stylex.props(styles.label)}>
        {children}
      </QuestionnairePrimitive.ChoiceLabel>
      <QuestionnairePrimitive.ChoiceShortcut {...stylex.props(kbdStyles.base)} />
    </QuestionnairePrimitive.Choice>
  )
}

function ChoiceIndicator({ type, checked, invalid }: QuestionnaireChoiceState) {
  const { control, box, glyph } = choiceControls[type]
  const sx = stylex.props(
    box,
    control.choice,
    styles.choiceBox,
    invalid && control.invalid,
    checked && control.checked,
  )
  return (
    <span aria-hidden="true" {...sx} className={clsx("arene-icons", sx.className)}>
      <span {...stylex.props(control.indicator, !checked && control.indicatorHidden)}>{glyph}</span>
    </span>
  )
}

type QuestionnaireChoiceDescriptionProps = useRender.ComponentProps<"span"> & Overrides

function QuestionnaireChoiceDescription({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: QuestionnaireChoiceDescriptionProps) {
  const sx = stylex.props(styles.choiceDescription, xstyle)
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      "data-slot": "questionnaire-choice-description",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type QuestionnaireInputProps = Omit<
  ComponentProps<typeof QuestionnairePrimitive.Input>,
  "className" | "render"
> &
  Overrides & {
    render?: useRender.ComponentProps<"input", QuestionnaireInputState>["render"]
  }

function QuestionnaireInput({ render, xstyle, ...props }: QuestionnaireInputProps) {
  return (
    <QuestionnairePrimitive.Input
      data-slot="questionnaire-input"
      {...props}
      render={(inputProps, state) => (
        <Input
          {...(inputProps as ComponentProps<typeof Input>)}
          data-slot="questionnaire-input"
          xstyle={xstyle}
          render={bindState(render, state)}
        />
      )}
    />
  )
}

type QuestionnaireErrorProps = Omit<
  ComponentProps<typeof QuestionnairePrimitive.Error>,
  "className"
> &
  Overrides

function QuestionnaireError({ xstyle, className, style, ...props }: QuestionnaireErrorProps) {
  const sx = stylex.props(fieldStyles.error, xstyle)
  return (
    <QuestionnairePrimitive.Error
      data-slot="questionnaire-error"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

type QuestionnaireActionsProps = useRender.ComponentProps<"div"> & Overrides

function QuestionnaireActions({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: QuestionnaireActionsProps) {
  const sx = stylex.props(styles.actions, xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "questionnaire-actions",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type QuestionnaireNavigationProps = Omit<
  ComponentProps<typeof QuestionnairePrimitive.Next>,
  "className" | "render"
> &
  Overrides & {
    render?: useRender.ComponentProps<"button", QuestionnaireNavigationState>["render"]
    variant?: ButtonVariant
    size?: ButtonSize
  }

type NavigationPart =
  | typeof QuestionnairePrimitive.Previous
  | typeof QuestionnairePrimitive.Skip
  | typeof QuestionnairePrimitive.Next
  | typeof QuestionnairePrimitive.Submit

function NavigationButton({
  primitive: Part,
  slotName,
  placement,
  render,
  variant = "default",
  size = "default",
  xstyle,
  className,
  ...props
}: QuestionnaireNavigationProps & {
  primitive: NavigationPart
  slotName: string
  placement: StyleXStyles
}) {
  return (
    <Part
      data-slot={slotName}
      {...props}
      render={(buttonProps, state) => (
        <Button
          {...(buttonProps as ComponentProps<typeof Button>)}
          data-slot={slotName}
          variant={variant}
          size={size}
          xstyle={[placement, xstyle]}
          className={className}
          render={bindState(render, state)}
        />
      )}
    />
  )
}

function QuestionnairePrevious({ variant = "outline", ...props }: QuestionnaireNavigationProps) {
  return (
    <NavigationButton
      primitive={QuestionnairePrimitive.Previous}
      slotName="questionnaire-previous"
      placement={styles.previous}
      variant={variant}
      {...props}
    />
  )
}

function QuestionnaireSkip({ variant = "outline", ...props }: QuestionnaireNavigationProps) {
  return (
    <NavigationButton
      primitive={QuestionnairePrimitive.Skip}
      slotName="questionnaire-skip"
      placement={styles.skip}
      variant={variant}
      {...props}
    />
  )
}

function QuestionnaireNext(props: QuestionnaireNavigationProps) {
  return (
    <NavigationButton
      primitive={QuestionnairePrimitive.Next}
      slotName="questionnaire-next"
      placement={styles.next}
      {...props}
    />
  )
}

function QuestionnaireSubmit(props: QuestionnaireNavigationProps) {
  return (
    <NavigationButton
      primitive={QuestionnairePrimitive.Submit}
      slotName="questionnaire-submit"
      placement={styles.next}
      {...props}
    />
  )
}

export {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
  questionnaireStyles,
  type QuestionnaireChoiceDefinition,
  type QuestionnaireChoiceState,
  type QuestionnaireInputState,
  type QuestionnaireInputType,
  type QuestionnaireItemDefinition,
  type QuestionnaireItemStatus,
  type QuestionnaireNavigationState,
  type QuestionnaireProps,
  type QuestionnaireShortcutMode,
}
