"use client"

import { useRender } from "@base-ui/react/use-render"
import type { CSSProperties, ReactNode } from "react"
import { Children, createContext, isValidElement, use, useState } from "react"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { Field as FieldPrimitive } from "@base-ui/react/field"
import { FieldStateContext } from "@ui/lib/field-state"
import { stateStyles } from "@ui/lib/state-styles"
import { labelStyles } from "@ui/base/label"
import { Separator } from "@ui/base/separator"
import { VStack, type SpacingStep } from "@ui/base/stack"
import { states } from "@ui/theme/states"
import {
  color,
  duration,
  ease,
  leading,
  radius,
  shadow,
  space,
  text,
} from "@ui/theme/tokens.stylex"

type FieldOrientation = "vertical" | "horizontal" | "responsive"

type FieldState = {
  orientation: FieldOrientation
  inContent: boolean
}

const FieldContext = createContext<FieldState | null>(null)

const GROUP_MD = "@container field-group (width >= 28rem)"

const styles = stylex.create({
  group: {
    width: "100%",
    containerType: "inline-size",
    containerName: "field-group",
  },
  field: {
    display: "flex",
    width: "100%",
    gap: space.s2,
  },
  horizontalWithContent: { alignItems: "flex-start" },
  responsiveWithContent: { alignItems: { default: "stretch", [GROUP_MD]: "flex-start" } },
  invalid: { color: color.destructive },
  control: { width: { default: "100%", [GROUP_MD]: "auto" } },
  content: {
    display: "flex",
    flexDirection: "column",
    gap: space.s1,
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: "0%",
  },
  label: { width: "fit-content" },
  labelGrow: { flexGrow: 1, flexShrink: 1, flexBasis: "auto" },
  card: {
    width: "100%",
    flexDirection: "column",
    padding: space.s2_5,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: "solid",
    "--carbon-border-color": color.transparent,
    borderColor: "var(--carbon-border-color)",
    backgroundColor: color.card,
    "--carbon-field-card-surface": shadow.raised,
    boxShadow: "var(--carbon-field-card-surface)",
    transitionProperty: "color, background-color, border-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  cardChecked: { "--carbon-border-color": color.foreground },
  cardFocused: { boxShadow: `var(--carbon-field-card-surface), ${shadow.ring}` },
  title: {
    display: "flex",
    alignItems: "center",
    gap: space.s2,
    width: "fit-content",
    fontSize: text.sm,
    lineHeight: 1,
    fontWeight: 500,
    "--carbon-icon-size": space.s4,
  },
  dimmed: { opacity: 0.5 },
  description: {
    color: color.mutedForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 400,
  },
  descriptionBalanced: { textWrap: "balance" },
  separator: {
    position: "relative",
    height: space.s5,
    marginBlock: `calc(-1 * ${space.s2})`,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
  separatorLine: {
    position: "absolute",
    insetInline: 0,
    top: "50%",
  },
  separatorContent: {
    position: "relative",
    display: "block",
    width: "fit-content",
    marginInline: "auto",
    paddingInline: space.s2,
    backgroundColor: color.background,
    color: color.mutedForeground,
  },
  error: {
    color: color.destructive,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 400,
  },
  errorList: {
    display: "flex",
    flexDirection: "column",
    gap: space.s1,
    marginInlineStart: space.s4,
    listStyleType: "disc",
  },
})

const orientations = stylex.create({
  vertical: { flexDirection: "column" },
  horizontal: { flexDirection: "row", alignItems: "center" },
  responsive: {
    flexDirection: { default: "column", [GROUP_MD]: "row" },
    alignItems: { default: "stretch", [GROUP_MD]: "center" },
  },
})

const fieldStyles = {
  field: styles.field,
  orientations,
  invalid: styles.invalid,
  control: styles.control,
  card: styles.card,
  description: styles.description,
  error: styles.error,
}

type StyleProps = {
  xstyle?: StyleXStyles
  className?: string
}

type FieldGroupProps = useRender.ComponentProps<"div"> &
  StyleProps & {
    gap?: SpacingStep
  }

function FieldGroup({ gap = 5, xstyle, className, ...props }: FieldGroupProps) {
  return (
    <VStack
      data-slot="field-group"
      gap={gap}
      xstyle={[styles.group, xstyle]}
      className={className}
      {...props}
    />
  )
}

type FieldProps = Omit<FieldPrimitive.Root.Props, "className" | "style"> &
  StyleProps & { style?: CSSProperties; orientation?: FieldOrientation }

function Field({
  render,
  orientation = "vertical",
  xstyle,
  className,
  style,
  children,
  ...props
}: FieldProps) {
  const hasContent = Children.toArray(children).some(
    (child) => isValidElement(child) && child.type === FieldContent,
  )
  return (
    <FieldContext value={{ orientation, inContent: false }}>
      <FieldPrimitive.Root
        data-slot="field"
        data-orientation={orientation}
        {...props}
        {...stateStyles(
          (state) => [
            styles.field,
            orientations[orientation],
            hasContent && orientation === "horizontal" && styles.horizontalWithContent,
            hasContent && orientation === "responsive" && styles.responsiveWithContent,
            (state.valid === false || props.invalid) && styles.invalid,
            xstyle,
          ],
          { className, style },
        )}
        render={(rootProps, state) => (
          <FieldStateContext value={{ ...state, valid: props.invalid ? false : state.valid }}>
            <FieldHost {...rootProps} render={render} fieldState={state} />
          </FieldStateContext>
        )}
      >
        {children}
      </FieldPrimitive.Root>
    </FieldContext>
  )
}

function FieldHost({
  render,
  ref,
  fieldState,
  ...props
}: useRender.ComponentProps<"div", FieldPrimitive.Root.State> & {
  fieldState: FieldPrimitive.Root.State
}) {
  return useRender({ defaultTagName: "div", render, ref, state: { ...fieldState }, props })
}

function FieldContent({
  render,
  ref,
  style,
  xstyle,
  className,
  children,
  ...props
}: useRender.ComponentProps<"div"> & StyleProps) {
  const field = use(FieldContext)
  const sx = stylex.props(styles.content, xstyle)

  return (
    <FieldContext value={field && { ...field, inContent: true }}>
      {useRender({
        defaultTagName: "div",
        render,
        ref,
        props: {
          "data-slot": "field-content",
          ...sx,
          ...props,
          className: clsx(sx.className, className),
          style: { ...sx.style, ...style },
          children,
        },
      })}
    </FieldContext>
  )
}

type FieldLabelProps = Omit<FieldPrimitive.Label.Props, "className" | "style"> &
  StyleProps & {
    style?: CSSProperties
    disabled?: boolean
    checked?: boolean
  }

function FieldItem({
  xstyle,
  className,
  style,
  ...props
}: Omit<FieldPrimitive.Item.Props, "className" | "style"> &
  StyleProps & { style?: CSSProperties }) {
  return (
    <FieldPrimitive.Item
      data-slot="field-item"
      {...props}
      {...stateStyles(() => [xstyle], { className, style })}
    />
  )
}

function FieldLabel({
  style,
  checked,
  disabled,
  xstyle,
  className,
  children,
  onFocus,
  onBlur,
  ...props
}: FieldLabelProps) {
  const field = use(FieldContext)
  const [focused, setFocused] = useState(false)
  const card = Children.toArray(children).some(
    (child) => isValidElement(child) && child.type === Field,
  )
  const grows = field !== null && !field.inContent && field.orientation !== "vertical"
  const resolve = (isDisabled: boolean) => [
    labelStyles.base,
    isDisabled && labelStyles.disabled,
    styles.label,
    grows && styles.labelGrow,
    card && styles.card,
    card && checked && styles.cardChecked,
    card && focused && states.ring,
    card && focused && styles.cardFocused,
    xstyle,
  ]
  const handlers = {
    onFocus: (event: Parameters<NonNullable<FieldPrimitive.Label.Props["onFocus"]>>[0]) => {
      onFocus?.(event)
      if (card) setFocused(event.target.matches(":focus-visible"))
    },
    onBlur: (event: Parameters<NonNullable<FieldPrimitive.Label.Props["onBlur"]>>[0]) => {
      onBlur?.(event)
      setFocused(false)
    },
  }
  const sx = stylex.props(...resolve(!!disabled))
  const { render, ref, nativeLabel, ...hostProps } = props
  const host = useRender({
    defaultTagName: "label",
    render,
    ref,
    enabled: !field,
    state: {
      disabled: !!disabled,
      valid: null,
      dirty: false,
      touched: false,
      filled: false,
      focused,
    },
    props: {
      ...hostProps,
      ...handlers,
      "data-slot": "field-label",
      "data-checked": card && checked ? "" : undefined,
      className: clsx("carbon-icons", sx.className, className),
      style: { ...sx.style, ...style },
      children,
    },
  })
  if (!field) return host
  return (
    <FieldPrimitive.Label
      data-slot="field-label"
      data-checked={card && checked ? "" : undefined}
      {...props}
      nativeLabel={nativeLabel}
      {...handlers}
      {...stateStyles((state) => resolve(disabled ?? state.disabled), {
        className,
        style,
        hook: "carbon-icons",
      })}
    >
      {children}
    </FieldPrimitive.Label>
  )
}

function FieldTitle({
  render,
  ref,
  style,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"div"> & StyleProps) {
  const state = use(FieldStateContext)
  const sx = stylex.props(styles.title, state?.disabled && styles.dimmed, xstyle)

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "field-title",
      ...sx,
      ...props,
      className: clsx("carbon-icons", sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

function FieldDescription({
  xstyle,
  className,
  style,
  ...props
}: Omit<FieldPrimitive.Description.Props, "className" | "style"> &
  StyleProps & { style?: CSSProperties }) {
  const field = use(FieldContext)
  const { render, ref, ...hostProps } = props
  const sx = stylex.props(styles.description, xstyle)
  const host = useRender({
    defaultTagName: "p",
    render,
    ref,
    enabled: !field,
    state: {
      disabled: false,
      valid: null,
      dirty: false,
      touched: false,
      filled: false,
      focused: false,
    },
    props: {
      ...hostProps,
      "data-slot": "field-description",
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
  if (!field) return host
  return (
    <FieldPrimitive.Description
      data-slot="field-description"
      {...props}
      {...stateStyles(
        () => [
          styles.description,
          field.orientation !== "vertical" && styles.descriptionBalanced,
          xstyle,
        ],
        { className, style },
      )}
    />
  )
}

function FieldSeparator({
  render,
  ref,
  style,
  children,
  xstyle,
  className,
  ...props
}: useRender.ComponentProps<"div"> & StyleProps) {
  const sx = stylex.props(styles.separator, xstyle)

  return useRender({
    defaultTagName: "div",
    render,
    ref,
    state: { content: !!children },
    props: {
      "data-slot": "field-separator",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
      children: (
        <>
          <Separator data-slot="field-separator-line" xstyle={styles.separatorLine} />
          {children && (
            <span data-slot="field-separator-content" {...stylex.props(styles.separatorContent)}>
              {children}
            </span>
          )}
        </>
      ),
    },
  })
}

type FieldErrorProps = Omit<FieldPrimitive.Error.Props, "className" | "style"> &
  StyleProps & { style?: CSSProperties; errors?: Array<{ message?: string } | undefined> }
function FieldError({ errors, children, xstyle, className, style, ...props }: FieldErrorProps) {
  const field = use(FieldContext)
  const fieldState = use(FieldStateContext)
  const content = children ?? errorContent(errors)
  const { render, ref, match, ...hostProps } = props
  const sx = stylex.props(styles.error, xstyle)
  const host = useRender({
    defaultTagName: "div",
    render,
    ref,
    enabled: !field && !!content,
    state: {
      disabled: false,
      valid: false,
      dirty: false,
      touched: false,
      filled: false,
      focused: false,
      transitionStatus: undefined,
    },
    props: {
      ...hostProps,
      role: "alert",
      "data-slot": "field-error",
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
      children: content,
    },
  })
  if (!field) return host
  return (
    <FieldPrimitive.Error
      data-slot="field-error"
      role="alert"
      {...props}
      match={
        match ??
        (errors !== undefined
          ? !!content
          : content != null && fieldState?.valid === false && !fieldState.disabled
            ? true
            : undefined)
      }
      {...stateStyles(() => [styles.error, xstyle], { className, style })}
      {...(content != null ? { children: content } : {})}
    />
  )
}

const FieldValidity = FieldPrimitive.Validity

function errorContent(errors: FieldErrorProps["errors"]): ReactNode {
  if (!errors?.length) return null

  const messages = [...new Set(errors.map((error) => error?.message).filter(Boolean))]
  if (messages.length === 0) return null
  if (messages.length === 1) return messages[0]

  return (
    <ul {...stylex.props(styles.errorList)}>
      {messages.map((message) => (
        <li key={message}>{message}</li>
      ))}
    </ul>
  )
}

export {
  Field,
  FieldContent,
  FieldItem,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldTitle,
  FieldValidity,
  fieldStyles,
  type FieldOrientation,
}
