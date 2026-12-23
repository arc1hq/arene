import { FileTsxIcon } from "@phosphor-icons/react/dist/csr/FileTsx"
import { File, Files, Folder } from "@ui/base/files"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./files.controls"

export default function FilesPlayground({
  defaultOpen,
  disabled,
  icon,
}: PlaygroundValues<typeof controls>) {
  const tsxIcon = icon ? <FileTsxIcon aria-hidden="true" /> : undefined

  return (
    <Files xstyle={widths.xs}>
      <Folder
        key={String(defaultOpen)}
        name="components"
        defaultOpen={defaultOpen}
        disabled={disabled}
      >
        <File name="button.tsx" icon={tsxIcon} />
        <File name="input.tsx" icon={tsxIcon} />
      </Folder>
      <Folder name="theme">
        <File name="states.ts" />
      </Folder>
      <File name="main.tsx" icon={tsxIcon} />
      <File name="package.json" />
    </Files>
  )
}
