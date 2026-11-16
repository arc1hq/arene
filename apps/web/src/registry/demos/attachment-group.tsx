import type { Icon } from "@phosphor-icons/react"
import { FileCodeIcon } from "@phosphor-icons/react/dist/csr/FileCode"
import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText"
import { TableIcon } from "@phosphor-icons/react/dist/csr/Table"
import { XIcon } from "@phosphor-icons/react/dist/csr/X"
import * as stylex from "@stylexjs/stylex"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@ui/base/attachment"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  card: { width: "16rem" },
})

type Upload = { name: string; meta: string } & ({ icon: Icon } | { src: string })

const uploads: Upload[] = [
  { name: "lecture-notes.pdf", meta: "PDF · 1.2 MB", icon: FileTextIcon },
  {
    name: "office-corridor.png",
    meta: "PNG · 760 KB",
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=120&auto=format&fit=crop&q=80",
  },
  { name: "measurements.csv", meta: "CSV · 24 KB", icon: TableIcon },
  { name: "solver.tsx", meta: "TSX · 14 KB", icon: FileCodeIcon },
]

export default function AttachmentGroupDemo() {
  return (
    <AttachmentGroup xstyle={widths.sm}>
      {uploads.map((upload) => (
        <Attachment key={upload.name} xstyle={styles.card}>
          {"src" in upload ? (
            <AttachmentMedia variant="image">
              <img src={upload.src} alt={upload.name} />
            </AttachmentMedia>
          ) : (
            <AttachmentMedia>
              <upload.icon aria-hidden="true" />
            </AttachmentMedia>
          )}
          <AttachmentContent>
            <AttachmentTitle>{upload.name}</AttachmentTitle>
            <AttachmentDescription>{upload.meta}</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label={`Remove ${upload.name}`}>
              <XIcon aria-hidden="true" />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      ))}
    </AttachmentGroup>
  )
}
