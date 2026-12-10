import { File, Files, Folder } from "@ui/base/files"
import { widths } from "@ui/theme/widths"

export default function FilesDemo() {
  return (
    <Files xstyle={widths.xs}>
      <Folder name="src" defaultOpen>
        <Folder name="components" defaultOpen>
          <File name="button.tsx" />
          <File name="input.tsx" />
        </Folder>
        <Folder name="theme">
          <File name="tokens.stylex.ts" />
          <File name="states.ts" />
        </Folder>
        <File name="main.tsx" />
      </Folder>
      <File name="package.json" />
      <File name="vite.config.ts" />
    </Files>
  )
}
