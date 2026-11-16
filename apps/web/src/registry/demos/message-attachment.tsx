import { DownloadSimpleIcon } from "@phosphor-icons/react/dist/csr/DownloadSimple"
import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@ui/base/attachment"
import { Bubble, BubbleContent } from "@ui/base/bubble"
import { Message, MessageContent } from "@ui/base/message"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function MessageAttachment() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Message align="end">
        <MessageContent>
          <Attachment orientation="vertical">
            <AttachmentMedia variant="image">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80"
                alt="Office corridor with glass walls"
              />
            </AttachmentMedia>
          </Attachment>
          <Bubble>
            <BubbleContent>
              Here is a photo of the new floor. Can you put it on the cover of the move plan?
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message>
        <MessageContent>
          <Bubble variant="secondary">
            <BubbleContent>
              Done. The move plan now opens with the photo on its cover page.
            </BubbleContent>
          </Bubble>
          <Attachment>
            <AttachmentMedia>
              <FileTextIcon aria-hidden="true" />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>move-plan.pdf</AttachmentTitle>
              <AttachmentDescription>PDF · 3.4 MB</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Download move-plan.pdf" variant="secondary">
                <DownloadSimpleIcon aria-hidden="true" />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>Thanks, that works.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </VStack>
  )
}
