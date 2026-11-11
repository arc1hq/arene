import { ArrowClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowClockwise"
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check"
import { ClockIcon } from "@phosphor-icons/react/dist/csr/Clock"
import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText"
import { FileXIcon } from "@phosphor-icons/react/dist/csr/FileX"
import { XIcon } from "@phosphor-icons/react/dist/csr/X"
import * as stylex from "@stylexjs/stylex"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@ui/base/attachment"
import { Progress } from "@ui/base/progress"
import { Spinner } from "@ui/base/spinner"
import { VStack } from "@ui/base/stack"
import { space } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  full: { width: "100%" },
  progress: { paddingBlockStart: space.s1 },
})

export default function AttachmentStates() {
  return (
    <VStack gap={2} xstyle={widths.sm}>
      <Attachment state="idle" xstyle={styles.full}>
        <AttachmentMedia>
          <ClockIcon aria-hidden="true" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>selected-file.pdf</AttachmentTitle>
          <AttachmentDescription>Ready to upload</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove selected-file.pdf">
            <XIcon aria-hidden="true" />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state="uploading" xstyle={styles.full}>
        <AttachmentMedia>
          <Spinner />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>design-system.zip</AttachmentTitle>
          <AttachmentDescription>Uploading · 64%</AttachmentDescription>
          <Progress value={64} aria-label="Uploading design-system.zip" xstyle={styles.progress} />
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Cancel upload">
            <XIcon aria-hidden="true" />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state="processing" xstyle={styles.full}>
        <AttachmentMedia>
          <FileTextIcon aria-hidden="true" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>market-research.pdf</AttachmentTitle>
          <AttachmentDescription>Processing document</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove market-research.pdf">
            <XIcon aria-hidden="true" />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state="error" xstyle={styles.full}>
        <AttachmentMedia>
          <FileXIcon aria-hidden="true" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>financial-model.xlsx</AttachmentTitle>
          <AttachmentDescription>Upload failed. Try again.</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Retry upload">
            <ArrowClockwiseIcon aria-hidden="true" />
          </AttachmentAction>
          <AttachmentAction aria-label="Remove financial-model.xlsx">
            <XIcon aria-hidden="true" />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state="done" xstyle={styles.full}>
        <AttachmentMedia>
          <CheckIcon aria-hidden="true" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>uploaded-report.pdf</AttachmentTitle>
          <AttachmentDescription>Uploaded · 1.8 MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove uploaded-report.pdf">
            <XIcon aria-hidden="true" />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    </VStack>
  )
}
