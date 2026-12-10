import { File, Files, Folder } from "@ui/base/files"
import { widths } from "@ui/theme/widths"

export default function FilesDisabled() {
  return (
    <Files xstyle={widths.xs}>
      <Folder name="src" defaultOpen>
        <File name="main.tsx" />
      </Folder>
      <Folder name="node_modules" disabled>
        <File name="react" />
      </Folder>
      <File name="package.json" />
    </Files>
  )
}
