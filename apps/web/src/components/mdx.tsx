import type { ComponentProps, ReactNode } from "react"
import type { MDXComponents } from "mdx/types"
import { Link } from "@tanstack/react-router"
import { Callout, CalloutDescription, CalloutTitle } from "@ui/base/callout"
import { CodeBlock, CodeBlockTab, CodeBlockTabs, Pre } from "@ui/base/code-block"
import { File, Files, Folder } from "@ui/base/files"
import { ImageZoom } from "@ui/base/image-zoom"
import { Step, Steps } from "@ui/base/steps"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/base/tabs"
import { ComponentPreview } from "@/components/component-preview"
import { InstallHeading, InstallTab, InstallTabs } from "@/components/install-tabs"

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
  img: (props: ComponentProps<"img">) => <ImageZoom {...props} />,
  pre: MDXPre,
  Callout,
  CalloutTitle,
  CalloutDescription,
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
