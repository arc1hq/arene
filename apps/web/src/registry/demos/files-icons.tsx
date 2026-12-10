import { FileCssIcon } from "@phosphor-icons/react/dist/csr/FileCss"
import { FileMdIcon } from "@phosphor-icons/react/dist/csr/FileMd"
import { FileTsxIcon } from "@phosphor-icons/react/dist/csr/FileTsx"
import { File, Files, Folder } from "@ui/base/files"
import { widths } from "@ui/theme/widths"

export default function FilesIcons() {
  return (
    <Files xstyle={widths.xs}>
      <Folder name="styles" defaultOpen>
        <File name="theme.css" icon={<FileCssIcon aria-hidden="true" />} />
        <File name="interop.css" icon={<FileCssIcon aria-hidden="true" />} />
      </Folder>
      <File name="app.tsx" icon={<FileTsxIcon aria-hidden="true" />} />
      <File name="README.md" icon={<FileMdIcon aria-hidden="true" />} />
    </Files>
  )
}
