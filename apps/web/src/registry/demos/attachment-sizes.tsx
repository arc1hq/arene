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
          <AttachmentTitle>Default attachment</AttachmentTitle>
          <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment size="sm" xstyle={styles.full}>
        <AttachmentMedia>
          <FileTextIcon aria-hidden="true" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Small attachment</AttachmentTitle>
          <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment size="xs" xstyle={styles.full}>
        <AttachmentMedia>
          <FileTextIcon aria-hidden="true" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Extra small attachment</AttachmentTitle>
        </AttachmentContent>
      </Attachment>
    </VStack>
  )
}
