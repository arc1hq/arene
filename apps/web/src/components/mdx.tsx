import type { ComponentProps, ReactNode } from "react"
import type { MDXComponents } from "mdx/types"
import { Link } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { CheckCircleIcon } from "@phosphor-icons/react/dist/csr/CheckCircle"
import { InfoIcon } from "@phosphor-icons/react/dist/csr/Info"
import { NotePencilIcon } from "@phosphor-icons/react/dist/csr/NotePencil"
import { WarningCircleIcon } from "@phosphor-icons/react/dist/csr/WarningCircle"
import { WarningIcon } from "@phosphor-icons/react/dist/csr/Warning"
import type { Icon as PhosphorIcon } from "@phosphor-icons/react"
import { Alert, AlertDescription, AlertTitle, type AlertVariant } from "@ui/base/alert"
import { CodeBlock, CodeBlockTab, CodeBlockTabs, Pre } from "@ui/base/code-block"
import { File, Files, Folder } from "@ui/base/files"
import { ImageZoom } from "@ui/base/image-zoom"
import { Step, Steps } from "@ui/base/steps"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/base/tabs"
import { ComponentPreview } from "@/components/component-preview"
import { InstallHeading, InstallTab, InstallTabs } from "@/components/install-tabs"
import { space } from "@ui/theme/tokens.stylex"

type MDXPreProps = ComponentProps<"pre"> & {
  icon?: ReactNode
  allowCopy?: boolean | "true" | "false"
}

function MDXPre({
  ref: _ref,
  tabIndex: _tabIndex,
  icon,
  allowCopy,
  title,
  className,
  style,
  children,
  ...props
}: MDXPreProps) {
  return (
    <CodeBlock
      title={title}
      icon={icon}
      allowCopy={allowCopy}
      className={className}
      style={style}
      {...props}
    >
      <Pre>{children}</Pre>
    </CodeBlock>
  )
}

const styles = stylex.create({
  alert: { marginBlock: space.s6 },
})

const alertIcons: Record<AlertVariant, PhosphorIcon> = {
  default: NotePencilIcon,
  info: InfoIcon,
  success: CheckCircleIcon,
  warning: WarningIcon,
  destructive: WarningCircleIcon,
}

function DocsAlert({ type, children }: { type: AlertVariant; children?: ReactNode }) {
  const Icon = alertIcons[type] ?? alertIcons.default
  return (
    <Alert variant={type} role="note" xstyle={styles.alert}>
      <Icon aria-hidden="true" />
      {children}
    </Alert>
  )
}

function Anchor({ href = "", children, ...props }: ComponentProps<"a">) {
  if (href.startsWith("/")) {
    return (
      <Link to={href} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  )
}

export const mdxComponents: MDXComponents = {
  a: Anchor,
  img: (props: ComponentProps<"img">) => <ImageZoom {...props} alt={props.alt ?? ""} />,
  pre: MDXPre,
  DocsAlert,
  AlertTitle,
  AlertDescription,
  CodeBlock,
  CodeBlockTabs,
  CodeBlockTab,
  ComponentPreview,
  File,
  Files,
  Folder,
  ImageZoom,
  InstallHeading,
  InstallTab,
  InstallTabs,
  Step,
  Steps,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
}
