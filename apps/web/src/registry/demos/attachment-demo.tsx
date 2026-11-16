import * as stylex from "@stylexjs/stylex"
import { FileCodeIcon } from "@phosphor-icons/react/dist/csr/FileCode"
import { XIcon } from "@phosphor-icons/react/dist/csr/X"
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
import { Spinner } from "@ui/base/spinner"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  full: { width: "100%" },
})

const images = [
  {
    name: "office-corridor.png",
    meta: "PNG · 760 KB",
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=300&auto=format&fit=crop&q=80",
    alt: "Office corridor with glass walls",
  },
  {
    name: "window-desk.jpg",
    meta: "JPG · 1.3 MB",
    src: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=300&auto=format&fit=crop&q=80",
    alt: "Laptop on a long desk by a window",
  },
  {
    name: "meeting-room.jpg",
    meta: "JPG · 880 KB",
    src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=300&auto=format&fit=crop&q=80",
    alt: "Meeting table in an open room",
  },
]

export default function AttachmentDemo() {
  return (
    <VStack gap={3} xstyle={widths.sm}>
      <AttachmentGroup>
        {images.map((image) => (
          <Attachment key={image.name} orientation="vertical">
            <AttachmentMedia variant="image">
              <img src={image.src} alt={image.alt} />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{image.name}</AttachmentTitle>
              <AttachmentDescription>{image.meta}</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        ))}
      </AttachmentGroup>
      <Attachment state="uploading" xstyle={styles.full}>
        <AttachmentMedia>
          <Spinner />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>survey-results.pdf</AttachmentTitle>
          <AttachmentDescription>Uploading · 48%</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Cancel upload">
            <XIcon aria-hidden="true" />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment xstyle={styles.full}>
        <AttachmentMedia>
          <FileCodeIcon aria-hidden="true" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>date-parser.ts</AttachmentTitle>
          <AttachmentDescription>TypeScript · 9 KB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove date-parser.ts">
            <XIcon aria-hidden="true" />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    </VStack>
  )
}
