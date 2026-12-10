"use client"

import {
  createContext,
  use,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type FocusEvent,
  type KeyboardEvent,
} from "react"
import { useRender } from "@base-ui/react/use-render"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react"
import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown"
import { CaretLeftIcon } from "@phosphor-icons/react/dist/csr/CaretLeft"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"
import { CaretUpIcon } from "@phosphor-icons/react/dist/csr/CaretUp"

import { Button } from "@ui/base/button"
import { states } from "@ui/theme/states"
import { radius, space } from "@ui/theme/tokens.stylex"

type CarouselApi = NonNullable<UseEmblaCarouselType[1]>
type CarouselOptions = Parameters<typeof useEmblaCarousel>[0]
type CarouselPlugin = NonNullable<Parameters<typeof useEmblaCarousel>[1]>[number]
type CarouselOrientation = "horizontal" | "vertical"

type CarouselLabels = {
  previous: string
  next: string
  slide: (index: number, count: number) => string
  announcement: (index: number, count: number) => string
}

const defaultCarouselLabels: CarouselLabels = {
  previous: "Previous slide",
  next: "Next slide",
  slide: (index, count) => `${index} of ${count}`,
  announcement: (index, count) => `Slide ${index} of ${count}`,
}

type CarouselContextValue = {
  viewportRef: UseEmblaCarouselType[0]
  api: CarouselApi | undefined
  orientation: CarouselOrientation
  canScrollPrev: boolean
  canScrollNext: boolean
  scrollPrev: () => void
  scrollNext: () => void
  slides: ReadonlyArray<HTMLElement>
  inView: ReadonlySet<number> | undefined
  labels: CarouselLabels
}

const CarouselContext = createContext<CarouselContextValue | null>(null)

function useCarousel() {
  const context = use(CarouselContext)
  if (!context) throw new Error("useCarousel must be used within a <Carousel />")
  return context
}

const gap = "var(--arene-carousel-gap)"
const bleed = `min(${space.s1}, var(--arene-carousel-gap))`
const buttonOffset = `calc(-1 * (${space.s8} + ${space.s4}))`

const styles = stylex.create({
  root: { position: "relative", "--arene-carousel-gap": space.s4 },
  viewport: {
    overflow: "hidden",
    padding: bleed,
    margin: `calc(-1 * ${bleed})`,
  },
  content: { display: "flex" },
  item: { minWidth: 0, flexShrink: 0, flexGrow: 0, flexBasis: "100%" },
  button: { position: "absolute", "--arene-button-radius": radius.full },
})

const orientations = stylex.create({
  horizontal: { flexDirection: "row", marginInlineStart: `calc(-1 * ${gap})` },
  vertical: { flexDirection: "column", marginBlockStart: `calc(-1 * ${gap})` },
})

const itemOrientations = stylex.create({
  horizontal: { paddingInlineStart: gap },
  vertical: { paddingBlockStart: gap },
})

const buttonPlacements = stylex.create({
  horizontalPrevious: {
    insetBlockStart: "50%",
    insetInlineStart: buttonOffset,
    translate: "0 -50%",
  },
  horizontalNext: {
    insetBlockStart: "50%",
    insetInlineEnd: buttonOffset,
    translate: "0 -50%",
  },
  verticalPrevious: {
    insetBlockStart: buttonOffset,
    insetInlineStart: "50%",
    translate: "-50% 0",
  },
  verticalNext: {
    insetBlockEnd: buttonOffset,
    insetInlineStart: "50%",
    translate: "-50% 0",
  },
})

const carouselStyles = {
  base: styles.root,
  viewport: styles.viewport,
  content: styles.content,
  item: styles.item,
  button: styles.button,
  orientations,
  itemOrientations,
  buttonPlacements,
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

function slidesInView(api: CarouselApi, orientation: CarouselOrientation) {
  const root = api.rootNode()
  const view = root.getBoundingClientRect()
  const padding = getComputedStyle(root)
  const horizontal = orientation === "horizontal"
  const start = horizontal
    ? view.left + parseFloat(padding.paddingLeft)
    : view.top + parseFloat(padding.paddingTop)
  const end = horizontal
    ? view.right - parseFloat(padding.paddingRight)
    : view.bottom - parseFloat(padding.paddingBottom)
  const visible = new Set<number>()
  api.slideNodes().forEach((slide, index) => {
    const box = slide.getBoundingClientRect()
    const overlap = horizontal
      ? Math.min(end, box.right) - Math.max(start, box.left)
      : Math.min(end, box.bottom) - Math.max(start, box.top)
    if (overlap > 1) visible.add(index)
  })
  return visible
}

function ownsArrowKeys(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      target.closest('input, textarea, select, [role="slider"]') !== null)
  )
}

type Overrides = { xstyle?: StyleXStyles; className?: string }

type CarouselProps = useRender.ComponentProps<"div"> &
  Overrides & {
    orientation?: CarouselOrientation
    opts?: CarouselOptions
    plugins?: ReadonlyArray<CarouselPlugin>
    setApi?: (api: CarouselApi) => void
    labels?: Partial<CarouselLabels>
  }

function Carousel({
  orientation = "horizontal",
  opts,
  plugins,
  setApi,
  labels: labelsProp,
  onKeyDown,
  render,
  ref,
  style,
  xstyle,
  className,
  children,
  ...props
}: CarouselProps) {
  const [viewportRef, api] = useEmblaCarousel(
    { ...opts, axis: orientation === "horizontal" ? "x" : "y" },
    plugins ? [...plugins] : undefined,
  )
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [slides, setSlides] = useState<ReadonlyArray<HTMLElement>>([])
  const [inView, setInView] = useState<ReadonlySet<number>>()
  const [announcement, setAnnouncement] = useState("")
  const userScroll = useRef(false)
  const labels = useMemo(() => ({ ...defaultCarouselLabels, ...labelsProp }), [labelsProp])

  useEffect(() => {
    if (!api) return
    const update = () => {
      setCanScrollPrev(api.canScrollPrev())
      setCanScrollNext(api.canScrollNext())
    }
    const measure = () => {
      setSlides(api.slideNodes())
      setInView(slidesInView(api, orientation))
    }
    const markUserScroll = () => {
      userScroll.current = true
    }
    update()
    measure()
    api
      .on("reInit", update)
      .on("reInit", measure)
      .on("select", update)
      .on("slidesInView", measure)
      .on("settle", measure)
      .on("pointerDown", markUserScroll)
    return () => {
      api
        .off("reInit", update)
        .off("reInit", measure)
        .off("select", update)
        .off("slidesInView", measure)
        .off("settle", measure)
        .off("pointerDown", markUserScroll)
    }
  }, [api, orientation])

  useEffect(() => {
    if (!api) return
    const announce = () => {
      if (!userScroll.current) return
      userScroll.current = false
      setAnnouncement(
        labels.announcement(api.selectedScrollSnap() + 1, api.scrollSnapList().length),
      )
    }
    const settle = () => {
      userScroll.current = false
    }
    api.on("select", announce).on("settle", settle)
    return () => {
      api.off("select", announce).off("settle", settle)
    }
  }, [api, labels])

  useEffect(() => {
    if (api) setApi?.(api)
  }, [api, setApi])

  const scrollPrev = () => {
    userScroll.current = true
    api?.scrollPrev(reducedMotion())
  }
  const scrollNext = () => {
    userScroll.current = true
    api?.scrollNext(reducedMotion())
  }

  const previousKey = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp"
  const nextKey = orientation === "horizontal" ? "ArrowRight" : "ArrowDown"

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented || ownsArrowKeys(event.target)) return
    if (event.key === previousKey) {
      event.preventDefault()
      scrollPrev()
    } else if (event.key === nextKey) {
      event.preventDefault()
      scrollNext()
    }
  }

  const sx = stylex.props(styles.root, xstyle)
  const element = useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      role: "region",
      "aria-roledescription": "carousel",
      "data-slot": "carousel",
      "data-orientation": orientation,
      ...sx,
      ...props,
      onKeyDown: handleKeyDown,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
      children: (
        <>
          {children}
          <span data-slot="carousel-announcer" aria-live="polite" {...stylex.props(states.srOnly)}>
            {announcement}
          </span>
        </>
      ),
    },
  })

  return (
    <CarouselContext
      value={{
        viewportRef,
        api,
        orientation,
        canScrollPrev,
        canScrollNext,
        scrollPrev,
        scrollNext,
        slides,
        inView,
        labels,
      }}
    >
      {element}
    </CarouselContext>
  )
}

type CarouselContentProps = useRender.ComponentProps<"div"> &
  Overrides & {
    viewportProps?: useRender.ComponentProps<"div"> & Overrides
  }

function CarouselContent({
  render,
  ref,
  style,
  xstyle,
  className,
  viewportProps,
  ...props
}: CarouselContentProps) {
  const { viewportRef, orientation } = useCarousel()
  const {
    xstyle: viewportXstyle,
    className: viewportClassName,
    style: viewportStyle,
    ...viewportRest
  } = viewportProps ?? {}
  const viewportSx = stylex.props(styles.viewport, viewportXstyle)
  const sx = stylex.props(styles.content, orientations[orientation], xstyle)
  const content = useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "data-slot": "carousel-content",
      ...sx,
      ...props,
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
  return (
    <div
      ref={viewportRef}
      data-slot="carousel-viewport"
      {...viewportSx}
      {...viewportRest}
      className={clsx(viewportSx.className, viewportClassName)}
      style={{ ...viewportSx.style, ...viewportStyle }}
    >
      {content}
    </div>
  )
}

type CarouselItemProps = useRender.ComponentProps<"div"> & Overrides

function CarouselItem({
  render,
  ref,
  style,
  xstyle,
  className,
  onFocus,
  onBlur,
  ...props
}: CarouselItemProps) {
  const { orientation, slides, inView, labels } = useCarousel()
  const [node, setNode] = useState<HTMLDivElement | null>(null)
  const [focusWithin, setFocusWithin] = useState(false)
  const index = node ? slides.indexOf(node) : -1
  const measured = index !== -1
  const sx = stylex.props(styles.item, itemOrientations[orientation], xstyle)
  return useRender({
    defaultTagName: "div",
    render,
    ref: [ref ?? null, setNode],
    props: {
      role: "group",
      "aria-roledescription": "slide",
      "aria-label": measured ? labels.slide(index + 1, slides.length) : undefined,
      "data-slot": "carousel-item",
      inert: measured && inView !== undefined && !inView.has(index) && !focusWithin,
      ...sx,
      ...props,
      onFocus: (event: FocusEvent<HTMLDivElement>) => {
        onFocus?.(event)
        setFocusWithin(true)
      },
      onBlur: (event: FocusEvent<HTMLDivElement>) => {
        onBlur?.(event)
        if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false)
      },
      className: clsx(sx.className, className),
      style: { ...sx.style, ...style },
    },
  })
}

type CarouselButtonProps = Omit<ComponentProps<typeof Button>, "disabled">

function CarouselPrevious({
  variant = "outline",
  size = "icon-sm",
  xstyle,
  onClick,
  children,
  ...props
}: CarouselButtonProps) {
  const { orientation, canScrollPrev, scrollPrev, labels } = useCarousel()
  const Icon = orientation === "horizontal" ? CaretLeftIcon : CaretUpIcon
  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      aria-label={labels.previous}
      disabled={!canScrollPrev}
      focusableWhenDisabled
      tabIndex={canScrollPrev ? undefined : -1}
      xstyle={[styles.button, buttonPlacements[`${orientation}Previous`], xstyle]}
      onClick={(event) => {
        onClick?.(event)
        scrollPrev()
      }}
      {...props}
    >
      {children ?? <Icon aria-hidden="true" />}
    </Button>
  )
}

function CarouselNext({
  variant = "outline",
  size = "icon-sm",
  xstyle,
  onClick,
  children,
  ...props
}: CarouselButtonProps) {
  const { orientation, canScrollNext, scrollNext, labels } = useCarousel()
  const Icon = orientation === "horizontal" ? CaretRightIcon : CaretDownIcon
  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      aria-label={labels.next}
      disabled={!canScrollNext}
      focusableWhenDisabled
      tabIndex={canScrollNext ? undefined : -1}
      xstyle={[styles.button, buttonPlacements[`${orientation}Next`], xstyle]}
      onClick={(event) => {
        onClick?.(event)
        scrollNext()
      }}
      {...props}
    >
      {children ?? <Icon aria-hidden="true" />}
    </Button>
  )
}

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  carouselStyles,
  defaultCarouselLabels,
  useCarousel,
  type CarouselApi,
  type CarouselButtonProps,
  type CarouselContentProps,
  type CarouselItemProps,
  type CarouselLabels,
  type CarouselOptions,
  type CarouselOrientation,
  type CarouselPlugin,
  type CarouselProps,
}
