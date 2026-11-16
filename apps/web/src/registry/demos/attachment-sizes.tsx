import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText"
import * as stylex from "@stylexjs/stylex"
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@ui/base/attachment"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  full: { width: "100%" },
})

export default function AttachmentSizes() {
  return (
    <VStack gap={3} xstyle={widths.sm}>
      <Attachment size="default" xstyle={styles.full}>
        <AttachmentMedia>
          <FileTextIcon aria-hidden="true" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>default · field-notes.pdf</AttachmentTitle>
          <AttachmentDescription>PDF · 1.6 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment size="sm" xstyle={styles.full}>
        <AttachmentMedia>
          <FileTextIcon aria-hidden="true" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>sm · field-notes.pdf</AttachmentTitle>
          <AttachmentDescription>PDF · 1.6 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment size="xs" xstyle={styles.full}>
        <AttachmentMedia>
          <FileTextIcon aria-hidden="true" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>xs · field-notes.pdf</AttachmentTitle>
        </AttachmentContent>
      </Attachment>
    </VStack>
  )
}
