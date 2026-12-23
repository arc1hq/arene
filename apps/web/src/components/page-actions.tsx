import { useEffect, useState, type ComponentType } from "react"
import { Link } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { clsx } from "clsx"
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/csr/ArrowLeft"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight"
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check"
import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown"
import { FilesIcon } from "@phosphor-icons/react/dist/csr/Files"
import type { IconProps } from "@phosphor-icons/react"
import { Button, buttonStyles } from "@ui/base/button"
import { ButtonGroup, ButtonGroupSeparator } from "@ui/base/button-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from "@ui/base/dropdown-menu"
import { HStack } from "@ui/base/stack"
import { toast } from "@ui/base/toast"
import { space } from "@ui/theme/tokens.stylex"
import ChatGPTIcon from "@icons/ChatGPTIcon"
import ClaudeIcon from "@icons/ClaudeIcon"
import CursorIcon from "@icons/CursorIcon"
import MarkdownIcon from "@icons/MarkdownIcon"
import V0Icon from "@icons/V0Icon"
import { docMarkdownPath, siteConfig } from "@/config/site"
import type { DocMeta } from "@/lib/docs"
import { fetchText, writeClipboard } from "@/lib/clipboard"

type Assistant = {
  name: string
  Icon: ComponentType<IconProps>
  href: (prompt: string) => string
}

const assistants: Assistant[] = [
  { name: "ChatGPT", Icon: ChatGPTIcon, href: (q) => `https://chatgpt.com/?hints=search&q=${q}` },
  { name: "v0", Icon: V0Icon, href: (q) => `https://v0.app/chat?q=${q}` },
  { name: "Claude", Icon: ClaudeIcon, href: (q) => `https://claude.ai/new?q=${q}` },
  {
    name: "Cursor",
    Icon: CursorIcon,
    href: (q) => `cursor://anysphere.cursor-deeplink/prompt?text=${q}`,
  },
]

const newTab = { target: "_blank", rel: "noopener noreferrer" } as const

const styles = stylex.create({
  square: { width: space.s7, paddingInline: 0 },
  menuItem: { gap: space.s2, "--arene-icon-size": space.s3_5 },
})

const arrowSx = stylex.props(
  buttonStyles.base,
  buttonStyles.variants.outline,
  buttonStyles.sizes.sm,
  buttonStyles.group.horizontal,
  styles.square,
)

function useCopied() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timeout = setTimeout(() => setCopied(false), 1600)
    return () => clearTimeout(timeout)
  }, [copied])

  return [copied, () => setCopied(true)] as const
}

function CopyPage({ markdownPath }: { markdownPath: string }) {
  const [copied, markCopied] = useCopied()
  const prompt = encodeURIComponent(
    `Read ${new URL(markdownPath, siteConfig.url)}, I want to ask questions about it.`,
  )

  const copy = () =>
    writeClipboard(fetchText(markdownPath)).then(markCopied, () =>
      toast.add({ type: "error", description: "Couldn't copy the page." }),
    )

  return (
    <ButtonGroup aria-label="Page">
      <Button variant="outline" size="sm" iconPosition="start" onClick={copy}>
        {copied ? <CheckIcon aria-hidden="true" /> : <FilesIcon aria-hidden="true" />}
        Copy page
      </Button>
      <ButtonGroupSeparator />
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              size="sm"
              aria-label="More page actions"
              xstyle={styles.square}
            />
          }
        >
          <CaretDownIcon aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLinkItem
            href={markdownPath}
            closeOnClick
            xstyle={styles.menuItem}
            {...newTab}
          >
            <MarkdownIcon />
            View as Markdown
          </DropdownMenuLinkItem>
          {assistants.map(({ name, Icon, href }) => {
            const url = href(prompt)
            return (
              <DropdownMenuLinkItem
                key={name}
                href={url}
                closeOnClick
                xstyle={styles.menuItem}
                {...(url.startsWith("https:") ? newTab : {})}
              >
                <Icon />
                Open with {name}
              </DropdownMenuLinkItem>
            )
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  )
}

function PageArrow({ doc, direction }: { doc?: DocMeta; direction: "previous" | "next" }) {
  const Icon = direction === "previous" ? ArrowLeftIcon : ArrowRightIcon
  const label = direction === "previous" ? "Previous page" : "Next page"

  if (!doc) {
    return (
      <Button variant="outline" size="sm" disabled aria-label={label} xstyle={styles.square}>
        <Icon />
      </Button>
    )
  }

  return (
    <Link
      to="/docs/$"
      params={{ _splat: doc.slug }}
      aria-label={`${label}: ${doc.title}`}
      data-slot="button"
      data-variant="outline"
      {...arrowSx}
      className={clsx("arene-icons", arrowSx.className)}
    >
      <Icon />
    </Link>
  )
}

export function PageActions({
  slug,
  prev,
  next,
}: {
  slug: string
  prev?: DocMeta
  next?: DocMeta
}) {
  return (
    <HStack align="center" gap={2}>
      <CopyPage markdownPath={docMarkdownPath(slug)} />
      <ButtonGroup aria-label="Pages">
        <PageArrow doc={prev} direction="previous" />
        <ButtonGroupSeparator />
        <PageArrow doc={next} direction="next" />
      </ButtonGroup>
    </HStack>
  )
}
